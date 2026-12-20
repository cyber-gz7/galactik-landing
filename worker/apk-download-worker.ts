interface Env {
  SUPABASE_URL: string;
  SUPABASE_ANON_KEY: string;
  GITHUB_APK_TOKEN: string;
  GITHUB_REPO?: string;
  APK_OBJECT_KEY?: string;
  ALLOWED_ORIGINS: string;
}

interface ReleaseAssetInfo {
  assetUrl: string;
  name: string;
  size: number;
  sha256: string;
  version: string;
}

interface GitHubReleaseAsset {
  name?: string;
  url?: string;
  size?: number;
  digest?: string;
}

interface GitHubReleaseResponse {
  tag_name?: string;
  assets?: GitHubReleaseAsset[];
}

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_PER_MIN = 20;
const RELEASE_CACHE_TTL_MS = 60_000;
const REPO_PATTERN = /^[A-Za-z0-9._-]+\/[A-Za-z0-9._-]+$/;

const rateBuckets = new Map<string, { count: number; resetAt: number }>();
let releaseCache: { key: string; expiresAt: number; data: ReleaseAssetInfo } | null = null;

function logEvent(event: string, data: Record<string, unknown>): void {
  console.log(JSON.stringify({ event, ts: new Date().toISOString(), ...data }));
}

function corsHeaders(origin: string | null, env: Env): HeadersInit {
  const allowed = (env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const headers: Record<string, string> = {
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Authorization, Content-Type',
    'Access-Control-Max-Age': '600',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    'Cache-Control': 'no-store',
    Vary: 'Origin'
  };
  if (origin && allowed.includes(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
  }
  return headers;
}

function jsonResponse(status: number, body: Record<string, unknown>, origin: string | null, env: Env): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders(origin, env)
    }
  });
}

function checkRate(ip: string): boolean {
  const now = Date.now();
  if (rateBuckets.size > 500) {
    for (const [k, v] of rateBuckets) {
      if (now > v.resetAt) rateBuckets.delete(k);
    }
  }
  const entry = rateBuckets.get(ip) || { count: 0, resetAt: now + RATE_WINDOW_MS };
  if (now > entry.resetAt) {
    entry.count = 0;
    entry.resetAt = now + RATE_WINDOW_MS;
  }
  entry.count += 1;
  rateBuckets.set(ip, entry);
  return entry.count <= RATE_MAX_PER_MIN;
}

async function verifySupabasePaidUser(
  jwt: string,
  env: Env
): Promise<{ ok: true; email: string; plan: string; hasCelularPack: boolean } | { ok: false; status: number; error: string }> {
  const baseUrl = env.SUPABASE_URL.replace(/\/$/, '');
  const userRes = await fetch(`${baseUrl}/auth/v1/user`, {
    headers: {
      apikey: env.SUPABASE_ANON_KEY,
      Authorization: `Bearer ${jwt}`
    }
  });
  if (!userRes.ok) {
    return { ok: false, status: 401, error: 'Sesión inválida o expirada.' };
  }
  const user = (await userRes.json()) as { id?: string; email?: string };
  if (!user?.id || !user?.email) {
    return { ok: false, status: 401, error: 'No se pudo verificar la cuenta.' };
  }

  const rpcRes = await fetch(`${baseUrl}/rest/v1/rpc/gl_can_download_android`, {
    method: 'POST',
    headers: {
      apikey: env.SUPABASE_ANON_KEY,
      Authorization: `Bearer ${jwt}`,
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: '{}'
  });
  if (!rpcRes.ok) {
    return { ok: false, status: 403, error: 'No se pudo validar tu plan actual.' };
  }
  const data = (await rpcRes.json()) as {
    allowed?: boolean;
    plan?: string;
    has_celular_pack?: boolean;
    error?: string;
  };
  const plan = String(data?.plan || 'FREE').trim().toUpperCase();
  const hasCelularPack = Boolean(data?.has_celular_pack);

  if (data?.error === 'CUENTA_SUSPENDIDA') {
    return { ok: false, status: 403, error: 'Tu cuenta está suspendida. Contacta a soporte.' };
  }
  if (!data?.allowed) {
    return {
      ok: false,
      status: 403,
      error: 'Esta descarga es solo para planes de pago (PLUS, PRO o AGENCY) o cuentas con el extra Celular Studio. Si no la tienes disponible, solicítalo a tu agencia.'
    };
  }
  return { ok: true, email: user.email, plan, hasCelularPack };
}

function githubHeaders(token: string, accept: string): HeadersInit {
  return {
    Authorization: `Bearer ${token}`,
    Accept: accept,
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'galactik-apk-gate'
  };
}

async function getLatestApkAsset(env: Env): Promise<{ ok: true; asset: ReleaseAssetInfo } | { ok: false; status: number; error: string }> {
  const repo = (env.GITHUB_REPO || 'cyber-gz7/galactik-apk').trim();
  const assetName = (env.APK_OBJECT_KEY || 'GalactikCam.apk').trim();
  if (!REPO_PATTERN.test(repo)) {
    return { ok: false, status: 500, error: 'Repositorio APK mal configurado.' };
  }
  if (!env.GITHUB_APK_TOKEN) {
    return { ok: false, status: 503, error: 'El servidor de descargas aún no tiene configurado el token del repositorio.' };
  }

  const cacheKey = `${repo}:${assetName}`;
  if (releaseCache && releaseCache.key === cacheKey && Date.now() < releaseCache.expiresAt) {
    return { ok: true, asset: releaseCache.data };
  }

  const relRes = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
    headers: githubHeaders(env.GITHUB_APK_TOKEN, 'application/vnd.github+json')
  });
  if (!relRes.ok) {
    logEvent('github_release_error', { status: relRes.status, repo });
    return { ok: false, status: 502, error: 'No se pudo consultar la última versión del APK.' };
  }

  const release = (await relRes.json()) as GitHubReleaseResponse;
  const asset = (release.assets || []).find((a) => a?.name === assetName && typeof a.url === 'string');
  if (!asset?.url || !asset.url.startsWith('https://api.github.com/')) {
    logEvent('github_asset_missing', { repo, assetName, tag: release.tag_name || '' });
    return { ok: false, status: 404, error: 'El APK no está adjunto en el último release.' };
  }

  const rawDigest = String(asset.digest || '');
  const sha256 = rawDigest.startsWith('sha256:') ? rawDigest.slice(7) : '';
  const info: ReleaseAssetInfo = {
    assetUrl: asset.url,
    name: assetName,
    size: typeof asset.size === 'number' ? asset.size : 0,
    sha256,
    version: String(release.tag_name || '').replace(/^v/i, '') || 'latest'
  };

  releaseCache = { key: cacheKey, expiresAt: Date.now() + RELEASE_CACHE_TTL_MS, data: info };
  return { ok: true, asset: info };
}

async function fetchPrivateAssetStream(assetUrl: string, token: string): Promise<Response> {
  // Handle GitHub's 302 redirect manually so the Authorization header is never sent to the storage host.
  const apiRes = await fetch(assetUrl, {
    headers: githubHeaders(token, 'application/octet-stream'),
    redirect: 'manual'
  });

  if (apiRes.status >= 300 && apiRes.status < 400) {
    const location = apiRes.headers.get('Location') || '';
    let parsed: URL;
    try {
      parsed = new URL(location);
    } catch {
      throw new Error('Invalid redirect URL from GitHub');
    }
    if (parsed.protocol !== 'https:') {
      throw new Error('Non-HTTPS redirect URL rejected');
    }
    return fetch(parsed.toString(), {
      headers: { 'User-Agent': 'galactik-apk-gate' }
    });
  }

  return apiRes;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get('Origin');
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin, env) });
    }

    const url = new URL(request.url);
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    if (!checkRate(ip)) {
      return jsonResponse(429, { error: 'Demasiados intentos. Espera un minuto.' }, origin, env);
    }

    if (url.pathname === '/health' && request.method === 'GET') {
      return jsonResponse(
        200,
        {
          ok: true,
          source: 'github-releases',
          repo: env.GITHUB_REPO || 'cyber-gz7/galactik-apk',
          configured: {
            supabase: Boolean(env.SUPABASE_URL && env.SUPABASE_ANON_KEY),
            github: Boolean(env.GITHUB_APK_TOKEN)
          }
        },
        origin,
        env
      );
    }

    if (url.pathname !== '/api/android/download' || (request.method !== 'POST' && request.method !== 'GET')) {
      return jsonResponse(404, { error: 'Ruta no encontrada' }, origin, env);
    }

    if (!env.SUPABASE_URL || !env.SUPABASE_ANON_KEY) {
      return jsonResponse(503, { error: 'El servidor de autenticación aún no está configurado.' }, origin, env);
    }

    const authHeader = request.headers.get('Authorization') || '';
    const jwt = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (!jwt || jwt.length > 4096) {
      return jsonResponse(401, { error: 'Inicia sesión para descargar Galactik Cam.' }, origin, env);
    }

    const auth = await verifySupabasePaidUser(jwt, env);
    if (!auth.ok) {
      return jsonResponse(auth.status, { error: auth.error }, origin, env);
    }

    const latest = await getLatestApkAsset(env);
    if (!latest.ok) {
      return jsonResponse(latest.status, { error: latest.error }, origin, env);
    }

    if (request.method === 'POST') {
      return jsonResponse(
        200,
        {
          allowed: true,
          email: auth.email,
          plan: auth.plan,
          has_celular_pack: auth.hasCelularPack,
          version: latest.asset.version,
          sha256: latest.asset.sha256,
          size: latest.asset.size
        },
        origin,
        env
      );
    }

    try {
      const upstream = await fetchPrivateAssetStream(latest.asset.assetUrl, env.GITHUB_APK_TOKEN);
      if (!upstream.ok || !upstream.body) {
        logEvent('github_asset_download_error', { status: upstream.status, version: latest.asset.version });
        return jsonResponse(502, { error: 'No se pudo descargar el APK en este momento.' }, origin, env);
      }

      const headers = new Headers(corsHeaders(origin, env));
      headers.set('Content-Type', 'application/vnd.android.package-archive');
      headers.set('Content-Disposition', `attachment; filename="${latest.asset.name}"`);
      const len = upstream.headers.get('Content-Length') || (latest.asset.size ? String(latest.asset.size) : '');
      if (len) headers.set('Content-Length', len);
      if (latest.asset.sha256) headers.set('X-APK-SHA256', latest.asset.sha256);
      headers.set('X-APK-Version', latest.asset.version);

      logEvent('apk_download_ok', { plan: auth.plan, version: latest.asset.version, size: latest.asset.size });
      return new Response(upstream.body, { status: 200, headers });
    } catch (err) {
      logEvent('apk_download_exception', { message: err instanceof Error ? err.message : String(err) });
      return jsonResponse(502, { error: 'Error al obtener el archivo APK.' }, origin, env);
    }
  }
};
