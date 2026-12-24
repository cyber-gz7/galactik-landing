# Despliegue seguro del portal Android (`GalactikCam.apk`) — 100% Gratis (sin tarjeta)

## Arquitectura
1. **Auth y planes:** Supabase Auth + RPC `public.gl_can_download_android()` (`v13_android_download`).
2. **Validación y entrega:** Cloudflare Worker `galactik-apk-gate` (`worker/apk-download-worker.ts`, 100,000 req/día gratis, sin tarjeta).
3. **Almacenamiento privado:** GitHub Releases del repositorio privado `cyber-gz7/galactik-apk` (siempre lee el release `Latest`, sin depender de R2).

## Secretos requeridos en Cloudflare Worker
En **Workers & Pages → `galactik-apk-gate` → Settings → Variables and Secrets** (tipo **Secret**):
- `SUPABASE_URL` — URL del proyecto Supabase.
- `SUPABASE_ANON_KEY` — Anon key pública del proyecto Supabase.
- `GITHUB_APK_TOKEN` — Fine-Grained PAT de GitHub limitado a `cyber-gz7/galactik-apk` con permiso **Contents: Read-only**.

## Variables de texto plano
- `ALLOWED_ORIGINS`: `https://tikprime.vercel.app,https://galactik-landing.vercel.app,https://cyber-gz7.github.io,http://localhost:5173`
- `GITHUB_REPO`: `cyber-gz7/galactik-apk`
- `APK_OBJECT_KEY`: `GalactikCam.apk`

## En `galactik-landing` (Variables de build / `.env.local`)
```env
VITE_SUPABASE_URL=https://dcsxkcextfdabuewfvek.supabase.co
VITE_SUPABASE_ANON_KEY=TU_ANON_KEY
VITE_APK_WORKER_URL=https://galactik-apk-gate.gerardyabdiel09.workers.dev
```

## Publicar una nueva versión del APK
Publica un nuevo release en `cyber-gz7/galactik-apk` marcado como **Latest** con `GalactikCam.apk` adjunto. El Worker detecta automáticamente la versión, tamaño y `SHA-256` en ≤ 60 segundos.
