import { useState, type FormEvent } from 'react';
import { Download, Lock, LogOut, ShieldCheck, Smartphone } from 'lucide-react';

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.replace(/\/$/, '') ?? '';
const SUPABASE_ANON = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ?? '';
const WORKER_URL = (import.meta.env.VITE_APK_WORKER_URL as string | undefined)?.replace(/\/$/, '') ?? '';

interface SessionState {
  accessToken: string;
  email: string;
  plan?: string;
  hasCelularPack?: boolean;
  sha256?: string;
  version?: string;
}

export function AndroidPortal() {
  const configured = Boolean(SUPABASE_URL && SUPABASE_ANON && WORKER_URL);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [session, setSession] = useState<SessionState | null>(null);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setError('');
    setInfo('');
    const cleanEmail = email.trim();
    if (!cleanEmail || !password) {
      setError('Ingresa tu correo y contraseña.');
      return;
    }
    setBusy(true);
    try {
      const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_ANON,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email: cleanEmail, password })
      });
      const data = (await res.json()) as { access_token?: string; user?: { email?: string }; error_description?: string; msg?: string };
      if (!res.ok || !data.access_token) {
        setError(data.error_description || data.msg || 'Correo o contraseña incorrectos.');
        return;
      }

      const check = await fetch(`${WORKER_URL}/api/android/download`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${data.access_token}`,
          'Content-Type': 'application/json'
        }
      });
      const checkJson = (await check.json()) as {
        allowed?: boolean;
        plan?: string;
        has_celular_pack?: boolean;
        sha256?: string;
        version?: string;
        error?: string;
      };
      if (!check.ok || !checkJson.allowed) {
        setError(checkJson.error || 'Tu cuenta no tiene un plan de pago activo. Solicítalo a tu agencia.');
        return;
      }

      setSession({
        accessToken: data.access_token,
        email: data.user?.email || cleanEmail,
        plan: checkJson.plan,
        hasCelularPack: Boolean(checkJson.has_celular_pack),
        sha256: checkJson.sha256,
        version: checkJson.version
      });
      setPassword('');
      setInfo('Acceso verificado. Listo para descargar Galactik Cam.');
    } catch {
      setError('No se pudo conectar con el servicio de autenticación.');
    } finally {
      setBusy(false);
    }
  }

  async function handleDownload() {
    if (!session) return;
    setBusy(true);
    setError('');
    try {
      const res = await fetch(`${WORKER_URL}/api/android/download`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${session.accessToken}` }
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        setError(err.error || 'No se pudo descargar el archivo.');
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'GalactikCam.apk';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setInfo('Descarga iniciada (GalactikCam.apk).');
    } catch {
      setError('Error descargando GalactikCam.apk.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="celular" className="wrap block">
      <div className="kicker">
        <Smartphone /> Nuevo en v3.3.6 · Solo Plan Pago
      </div>
      <h2>
        Galactik Cam <em>para Android.</em>
      </h2>
      <div
        style={{
          marginTop: 28,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: 22,
          alignItems: 'stretch'
        }}
      >
        <article
          style={{
            padding: 26,
            borderRadius: 24,
            border: '1px solid rgba(255,255,255,0.12)',
            background: 'linear-gradient(155deg, rgba(255,255,255,0.06), rgba(18,14,34,0.82))',
            backdropFilter: 'blur(20px)',
            display: 'flex',
            flexDirection: 'column',
            gap: 14
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#67e8f9', fontWeight: 700, fontSize: 13 }}>
            <ShieldCheck size={18} /> Capturadora anti-calor y cámara inalámbrica
          </div>
          <p style={{ fontSize: 15 }}>
            Transmite tu pantalla de juego (Free Fire, Call of Duty, etc.) o la cámara de tu teléfono directo a <strong>Galactik Live 3.3.6</strong> por Wi-Fi local, Hotspot o cable USB — sin internet y con audio independiente.
          </p>
          <ul style={{ margin: 0, paddingLeft: 18, color: '#d0cddd', lineHeight: 1.8, fontSize: 14 }}>
            <li>Descarga protegida con sesión verificada (Supabase Auth + Cloudflare Worker).</li>
            <li>Cero publicidad, cero rastreo y actualización verificada con hash SHA-256.</li>
            <li>Si no tienes la función disponible, <strong>solicítalo a tu agencia</strong> para probarla.</li>
          </ul>
        </article>

        <article
          style={{
            padding: 26,
            borderRadius: 24,
            border: '1px solid rgba(168,85,247,0.32)',
            background: 'linear-gradient(155deg, rgba(157,107,255,0.12), rgba(12,9,24,0.9))',
            backdropFilter: 'blur(20px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 14
          }}
        >
          {!configured ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#fde68a', fontWeight: 700 }}>
                <Lock size={18} /> Portal en configuración segura
              </div>
              <p style={{ fontSize: 14 }}>
                La descarga de <strong>GalactikCam.apk</strong> se habilita iniciando sesión con tu cuenta de plan pago. Mientras se vincula el servidor de descarga, también puedes descargarla directamente desde el módulo <strong>Celular Studio</strong> dentro de Galactik Live 3.3.6.
              </p>
            </div>
          ) : session ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <div>
                  <div style={{ fontSize: 12, color: '#b4b3c4' }}>
                    Sesión verificada · Plan {session.plan}
                    {session.hasCelularPack ? ' · Extra Celular Studio' : ''}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{session.email}</div>
                </div>
                <button
                  type="button"
                  className="button ghost"
                  style={{ minHeight: 38, padding: '6px 12px', fontSize: 13 }}
                  onClick={() => setSession(null)}
                >
                  <LogOut size={15} /> Salir
                </button>
              </div>
              <button type="button" className="button primary" disabled={busy} onClick={() => void handleDownload()}>
                <Download size={18} /> {busy ? 'Preparando descarga...' : `Descargar GalactikCam v${session.version || '1.0.5'}`}
              </button>
              {session.sha256 && (
                <div style={{ fontSize: 11, fontFamily: 'Jet, monospace', color: '#9ee7ff', wordBreak: 'break-all' }}>
                  SHA-256: {session.sha256}
                </div>
              )}
              {info && <p style={{ fontSize: 13, color: '#6ee7b7' }}>{info}</p>}
              {error && <p style={{ fontSize: 13, color: '#fda4af' }}>{error}</p>}
            </div>
          ) : (
            <form onSubmit={(e) => void handleLogin(e)} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 15 }}>
                <Lock size={17} color="#c7aaff" /> Inicia sesión para descargar el APK
              </div>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@correo.com"
                style={{
                  height: 44,
                  borderRadius: 12,
                  border: '1px solid rgba(255,255,255,0.16)',
                  background: 'rgba(8,6,16,0.75)',
                  color: '#fff',
                  padding: '0 14px',
                  fontSize: 14
                }}
              />
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Contraseña"
                style={{
                  height: 44,
                  borderRadius: 12,
                  border: '1px solid rgba(255,255,255,0.16)',
                  background: 'rgba(8,6,16,0.75)',
                  color: '#fff',
                  padding: '0 14px',
                  fontSize: 14
                }}
              />
              {error && <p style={{ fontSize: 13, color: '#fda4af' }}>{error}</p>}
              <button type="submit" className="button primary" disabled={busy}>
                <Download size={17} /> {busy ? 'Verificando plan...' : 'Entrar y descargar APK'}
              </button>
              <span style={{ fontSize: 12, color: '#b4b3c4' }}>
                ¿No tienes acceso? Solicítalo a tu agencia para probar esta función nueva.
              </span>
            </form>
          )}
        </article>
      </div>
    </section>
  );
}
