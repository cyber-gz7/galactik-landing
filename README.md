# TikPrime · Página oficial y descargas

Página de **TikPrime** (antes Galactik App) y repositorio público donde se publican sus instaladores.

TikPrime es una app de Windows para creadores de TikTok LIVE: alertas por regalo, voz del chat, overlays para OBS y TikTok LIVE Studio, acciones y eventos, Roblox, Minecraft y tu celular como cámara con TikPrimeCel.

- **Página:** https://cyber-gz7.github.io/galactik-landing/ y https://galactik-landing.vercel.app/
- **Instalador:** [TikPrime para Windows](https://github.com/cyber-gz7/galactik-landing/releases/latest/download/TikPrime_x64-setup.exe)

## Desarrollo

```bash
npm install
npm run dev
npm run build
```

- `src/content.ts`: textos, precios y guías.
- `src/App.tsx`: secciones de la página.
- `src/AndroidPortal.tsx`: acceso y descarga de TikPrimeCel.
- `src/index.css`: única hoja de estilos.
- `public/capturas/`: capturas reales de la app.

Al subir cambios a `main`, la página se publica sola (`.github/workflows/deploy.yml` y Vercel).
