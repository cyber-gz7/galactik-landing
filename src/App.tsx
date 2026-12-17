import { useEffect, useState, type ReactNode } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Cloud,
  Cpu,
  Disc3,
  Download,
  Gamepad2,
  Heart,
  Layers,
  MessageCircle,
  Mic,
  Music2,
  Play,
  Sparkles,
  Zap,
} from 'lucide-react';
import LiveSignal from './LiveSignal';
import {
  DISCORD_USER,
  DOWNLOAD_URL,
  FALLBACK_VERSION,
  FAQS,
  FEATURES,
  PASSES,
  PLANS,
  RELEASES_API,
  SHOTS,
  STEPS,
  TIMELINE,
  WHATSAPP_URL,
} from './data';

const FEATURE_ICONS = { games: Gamepad2, zap: Zap, layers: Layers, mic: Mic, music: Music2, cpu: Cpu } as const;

function useVersion() {
  const [version, setVersion] = useState(FALLBACK_VERSION);
  useEffect(() => {
    const ctrl = new AbortController();
    fetch(RELEASES_API, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { tag_name?: string } | null) => {
        if (j?.tag_name) setVersion(j.tag_name.replace(/^v/, ''));
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, []);
  return version;
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.gk-reveal');
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-cyan">
      <span className="h-px w-6 bg-cyan/70" />
      {children}
    </p>
  );
}

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: ReactNode; text?: string }) {
  return (
    <div className="gk-reveal mx-auto max-w-2xl text-center">
      <div className="flex justify-center">
        <Eyebrow>{eyebrow}</Eyebrow>
      </div>
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">{text}</p>}
    </div>
  );
}

function DownloadButton({ big = false }: { big?: boolean }) {
  return (
    <a
      href={DOWNLOAD_URL}
      className={`gk-btn-main inline-flex items-center justify-center gap-2.5 rounded-lg font-display font-bold text-white ${
        big ? 'px-7 py-4 text-base' : 'px-5 py-3 text-sm'
      }`}
    >
      <Download className={big ? 'h-5 w-5' : 'h-4 w-4'} />
      Descargar gratis para Windows
    </a>
  );
}

function Nav({ version }: { version: string }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const links = [
    ['#funciones', 'Funciones'],
    ['#app', 'La app'],
    ['#historia', 'Historia'],
    ['#planes', 'Planes'],
    ['#preguntas', 'Preguntas'],
  ];
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? 'border-b border-ob-line bg-ob/85 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#inicio" className="flex items-center gap-2.5">
          <img src="./galactk-logo.png" alt="" className="h-9 w-9 drop-shadow-[0_0_12px_rgba(157,78,221,0.7)]" />
          <span className="font-display text-lg font-bold tracking-tight text-ink">
            Galactik <span className="text-neon-hi">App</span>
          </span>
          <span className="hidden rounded border border-ob-line px-1.5 py-0.5 font-mono text-[10px] text-ink-soft sm:inline">
            v{version}
          </span>
        </a>
        <div className="hidden items-center gap-7 text-sm font-medium text-ink-soft lg:flex">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="transition hover:text-ink">
              {label}
            </a>
          ))}
        </div>
        <a
          href={DOWNLOAD_URL}
          className="inline-flex items-center gap-2 rounded-lg border border-neon/50 bg-neon/15 px-4 py-2 text-sm font-bold text-ink transition hover:bg-neon/30"
        >
          <Download className="h-4 w-4" /> <span className="hidden sm:inline">Descargar</span>
        </a>
      </nav>
    </header>
  );
}

function Hero({ version }: { version: string }) {
  return (
    <section id="inicio" className="relative isolate overflow-hidden pb-20 pt-28 sm:pt-36">
      <div className="absolute inset-0 -z-10">
        <img src="./art/hero-stage.webp" alt="" className="h-full w-full object-cover object-right opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-r from-ob via-ob/75 to-ob/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-ob via-transparent to-ob/60" />
        <div className="gk-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-neon/20 blur-[140px]" />
        <div className="absolute right-0 top-40 h-[380px] w-[380px] rounded-full bg-cyan/10 blur-[140px]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-ob-line bg-ob-panel/80 px-3 py-1.5 text-xs font-semibold text-ink-soft backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_8px_#00e5ff]" />
            Versión {version} · Hecha en Perú 🇵🇪
          </div>
          <h1 className="mt-6 font-display text-[2.6rem] font-bold leading-[1.02] tracking-[-0.03em] text-ink sm:text-6xl xl:text-7xl">
            Tu TikTok LIVE
            <br />
            <span className="bg-gradient-to-r from-neon-hi via-[#c58bff] to-cyan bg-clip-text text-transparent">interactivo</span>,
            <br />
            sin saturar tu laptop.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            Conecta cada regalo con Roblox, Minecraft y GTA. Suma overlays 9:16, voces al instante, alertas y música pedida por el chat. Todo en
            <strong className="text-ink"> una sola app</strong>.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <DownloadButton big />
            <a
              href="#app"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-ob-line bg-ob-panel/70 px-7 py-4 font-display text-base font-bold text-ink backdrop-blur transition hover:border-cyan/60"
            >
              <Play className="h-4 w-4 text-cyan" /> Ver la app por dentro
            </a>
          </div>
          <p className="mt-4 font-mono text-xs text-ink-soft">Windows 10 y 11 · Cuenta gratis · Sin tarjeta</p>
        </div>

        <LiveSignal />
      </div>

      <div className="mx-auto mt-20 grid max-w-5xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-ob-line bg-ob-line px-0 sm:grid-cols-4">
        {[
          ['< 1 s', 'para que hable una voz de personaje'],
          ['63', 'efectos de Minecraft listos'],
          ['1 app', 'en lugar de 3 o 4 abiertas'],
          ['9:16', 'tu pantalla vertical en un enlace'],
        ].map(([n, t]) => (
          <div key={n} className="bg-ob-panel/95 px-5 py-6 text-center">
            <p className="gk-text-glow font-display text-3xl font-bold text-ink sm:text-4xl">{n}</p>
            <p className="mt-1.5 text-xs leading-snug text-ink-soft sm:text-sm">{t}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Features() {
  const bg: Record<string, string> = {
    games: './assets/banner-roblox-duel-pro.webp',
    layers: './assets/banner-tops-pro.webp',
    music: './assets/banner-sounds-pro.webp',
  };
  return (
    <section id="funciones" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="Todo en un solo lugar"
          title={
            <>
              Lo que antes eran <span className="text-neon-hi">cuatro apps</span>
            </>
          }
          text="Juegos, overlays, voces, alertas y música conectados a tu directo. Configuras una vez y sales en vivo."
        />
        <div className="mt-16 grid gap-4 md:grid-cols-6">
          {FEATURES.map((f, i) => {
            const Icon = FEATURE_ICONS[f.icon as keyof typeof FEATURE_ICONS];
            const wide = i === 0 || i === 2 || i === 4;
            const span = i === 0 ? 'md:col-span-4' : i === 1 ? 'md:col-span-2' : i === 2 ? 'md:col-span-3' : i === 3 ? 'md:col-span-3' : i === 4 ? 'md:col-span-4' : 'md:col-span-2';
            return (
              <article
                key={f.title}
                className={`gk-reveal group relative overflow-hidden rounded-xl border border-ob-line bg-ob-panel p-7 transition hover:border-neon/50 ${span}`}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                {wide && bg[f.icon] && (
                  <>
                    <img src={bg[f.icon]} alt="" className="absolute inset-0 h-full w-full object-cover opacity-50 transition duration-700 group-hover:scale-105 group-hover:opacity-70" />
                    <div className="absolute inset-0 bg-gradient-to-r from-ob-panel via-ob-panel/85 to-transparent" />
                  </>
                )}
                {f.icon === 'layers' && (
                  <img
                    src="./shots/ov-taptaps.webp"
                    alt="Overlay de tap taps"
                    className="absolute -right-6 top-5 hidden w-52 rotate-[-4deg] drop-shadow-[0_10px_30px_rgba(255,46,170,0.45)] transition duration-500 group-hover:rotate-0 sm:block"
                  />
                )}
                <div className="relative max-w-md">
                  <span className="grid h-11 w-11 place-items-center rounded-lg border border-neon/40 bg-neon/15 text-neon-hi shadow-[0_0_24px_-6px_rgba(157,78,221,0.9)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-ink">{f.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{f.text}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="gk-reveal mt-4 flex flex-col items-start gap-4 rounded-xl border border-dashed border-cyan/40 bg-cyan/[0.04] p-6 sm:flex-row sm:items-center">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-cyan/40 text-cyan">
            <Cloud className="h-5 w-5" />
          </span>
          <div>
            <p className="font-display font-bold text-ink">
              Próximamente: tus datos en la nube <span className="ml-2 rounded bg-cyan/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-cyan">en pruebas</span>
            </p>
            <p className="mt-1 text-sm text-ink-soft">Tus tops, perfiles y configuración iguales en todas tus PCs, para no empezar de cero nunca.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Showcase() {
  const [active, setActive] = useState(0);
  const shot = SHOTS[active];
  return (
    <section id="app" className="relative isolate overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-x-0 top-1/3 -z-10 mx-auto h-[600px] max-w-5xl rounded-full bg-neon/15 blur-[160px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle eyebrow="La app por dentro" title="Así se ve de verdad" text="Capturas reales de la app, sin maquillaje. Toca cada pestaña." />

        <div className="gk-reveal mt-12 flex flex-wrap justify-center gap-2">
          {SHOTS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(i)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                i === active ? 'border-neon bg-neon text-white shadow-[0_0_24px_-4px_rgba(157,78,221,0.9)]' : 'border-ob-line bg-ob-panel text-ink-soft hover:text-ink'
              }`}
            >
              {s.tab}
            </button>
          ))}
        </div>

        <div className="gk-reveal mx-auto mt-10 max-w-6xl">
          <div className="gk-corner overflow-hidden rounded-xl border border-ob-line bg-ob-panel shadow-[0_40px_120px_-30px_rgba(157,78,221,0.55)]">
            <div className="flex items-center gap-2 border-b border-ob-line bg-ob-raised/80 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-xs text-ink-soft">Galactik App — {shot.tab}</span>
            </div>
            <div className="relative aspect-[1100/829] w-full bg-ob">
              {SHOTS.map((s, i) => (
                <img
                  key={s.id}
                  src={s.img}
                  alt={`Pantalla de ${s.tab} en Galactik App`}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${i === active ? 'opacity-100' : 'opacity-0'}`}
                />
              ))}
            </div>
          </div>
          <div className="mt-6 text-center">
            <h3 className="font-display text-2xl font-bold text-ink">{shot.title}</h3>
            <p className="mx-auto mt-2 max-w-xl text-ink-soft">{shot.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Games() {
  const games = [
    { name: 'Roblox GvG', img: './assets/banner-roblox-duel-pro.webp', text: 'Duelo de regalos con marcador, tap taps y sonidos. Modos Roblox, Fútbol, Free Fire y Duelo.', tag: 'Gift vs Gift' },
    { name: 'Minecraft', img: './art/game-minecraft.webp', text: 'Mod propio, servidor con un clic, kit inicial y 63 efectos: rayos, jefes, tótems y más.', tag: 'Mod propio' },
    { name: 'GTA', img: './art/game-gta.webp', text: 'Tarjetas por regalo en cuatro diseños para OBS o TikTok LIVE Studio. Importa tus presets.', tag: 'Tarjetas' },
  ];
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle eyebrow="Juegos interactivos" title="Tu audiencia juega contigo" text="Cada regalo cambia lo que pasa en tu juego. Ellos se emocionan, tú creces." />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {games.map((g, i) => (
            <article
              key={g.name}
              className="gk-reveal group relative flex min-h-[360px] flex-col justify-end overflow-hidden rounded-xl border border-ob-line p-7"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <img src={g.img} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-ob via-ob/55 to-transparent" />
              <div className="relative">
                <span className="rounded border border-cyan/40 bg-ob/70 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-cyan">{g.tag}</span>
                <h3 className="mt-4 font-display text-3xl font-bold text-ink">{g.name}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{g.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section id="historia" className="relative isolate overflow-hidden py-24 sm:py-32">
      <div className="gk-grid absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent,black,transparent)]" />
      <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr]">
        <div className="gk-reveal lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>Cómo nació</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            Empezó con un contador de <span className="text-live">100 muertes</span>.
          </h2>
          <div className="mt-8 space-y-4 text-lg leading-relaxed text-ink-soft">
            <p>
              Hace unos meses empecé a hacer directos interactivos de Minecraft mientras estudio Ingeniería de Sistemas aquí en Perú. Tenía que abrir tres o cuatro programas a la vez y mi laptop apenas aguantaba.
            </p>
            <p>
              Un día programé un contador que leía los registros del juego: al llegar a 100 muertes saltaba <span className="font-mono font-bold text-live">FINISH</span> y me tocaban 300 sentadillas. El chat preguntó de dónde lo saqué. Les dije que lo creé yo. Ahí nació esta app.
            </p>
            <p>Hoy sigo entrando a llamadas con streamers nuevos para dejarles todo listo.</p>
          </div>
          <figure className="relative mt-10 overflow-hidden rounded-xl border border-neon/40 p-6 pt-56 sm:pt-64">
            <img src="./art/story.webp" alt="" className="absolute inset-0 -z-0 h-full w-full object-cover object-[50%_30%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-ob via-ob/85 to-transparent" />
            <div className="relative">
            <blockquote className="font-display text-xl font-semibold leading-snug text-ink">
              «Nació para salvar mi laptop en pleno directo. Hoy la construyo junto a cada streamer que la prueba.»
            </blockquote>
            <figcaption className="mt-4 flex items-center gap-3">
              <img src="./galactk-logo.png" alt="" className="h-10 w-10" />
              <div>
                <p className="font-bold text-ink">GZ7</p>
                <p className="text-sm text-ink-soft">Creador y desarrollador</p>
              </div>
            </figcaption>
            </div>
          </figure>
        </div>

        <ol className="relative space-y-5 border-l border-ob-line pl-8">
          {TIMELINE.map((t, i) => (
            <li key={t.title} className="gk-reveal relative" style={{ transitionDelay: `${i * 70}ms` }}>
              <span
                className={`absolute -left-[41px] top-6 grid h-4 w-4 place-items-center rounded-full border-2 ${
                  i === TIMELINE.length - 1 ? 'border-cyan bg-cyan shadow-[0_0_14px_#00e5ff]' : 'border-neon bg-ob'
                }`}
              />
              <div className="rounded-xl border border-ob-line bg-ob-panel p-6 transition hover:border-neon/50">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-cyan">{t.tag}</span>
                <h3 className="mt-2 font-display text-xl font-bold text-ink">{t.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{t.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle eyebrow="En 3 pasos" title="De cero a en vivo en minutos" />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <div key={s.n} className="gk-reveal relative rounded-xl border border-ob-line bg-ob-panel p-7" style={{ transitionDelay: `${i * 90}ms` }}>
              <p className="font-mono text-5xl font-bold text-neon/40">{s.n}</p>
              <h3 className="mt-4 font-display text-xl font-bold text-ink">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{s.text}</p>
              {i < STEPS.length - 1 && <ArrowRight className="absolute -right-4 top-1/2 z-10 hidden h-7 w-7 -translate-y-1/2 rounded-full border border-ob-line bg-ob p-1.5 text-cyan md:block" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Plans() {
  return (
    <section id="planes" className="relative isolate py-24 sm:py-32">
      <div className="absolute inset-x-0 top-1/4 -z-10 mx-auto h-[500px] max-w-4xl rounded-full bg-neon/10 blur-[160px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle eyebrow="Planes" title="Empieza gratis, crece a tu ritmo" text="Precios en dólares. Sin contratos: cambias o cancelas cuando quieras." />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <div
              key={p.name}
              className={`gk-reveal relative flex flex-col rounded-xl border p-8 ${
                p.highlight ? 'gk-corner border-neon/70 bg-gradient-to-b from-neon/20 to-ob-panel shadow-[0_30px_90px_-30px_rgba(157,78,221,0.8)]' : 'border-ob-line bg-ob-panel'
              }`}
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-8 flex items-center gap-1 rounded-full bg-neon px-3 py-1 text-xs font-bold text-white">
                  <Sparkles className="h-3 w-3" /> Más completo
                </span>
              )}
              <p className="font-mono text-sm font-bold tracking-[0.2em] text-cyan">{p.name}</p>
              <p className="mt-4 font-display text-5xl font-bold text-ink">
                {p.price}
                <span className="text-lg font-medium text-ink-soft">{p.period}</span>
              </p>
              <p className="mt-3 text-ink-soft">{p.pitch}</p>
              <ul className="mt-7 flex-1 space-y-3">
                {p.items.map((it) => (
                  <li key={it} className="flex gap-3 text-sm text-ink">
                    <Check className={`mt-0.5 h-4 w-4 shrink-0 ${p.highlight ? 'text-neon-hi' : 'text-cyan'}`} />
                    {it}
                  </li>
                ))}
              </ul>
              <a
                href={p.name === 'FREE' ? DOWNLOAD_URL : WHATSAPP_URL}
                target={p.name === 'FREE' ? undefined : '_blank'}
                rel="noreferrer"
                className={`mt-8 inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 font-display font-bold transition ${
                  p.highlight ? 'gk-btn-main text-white' : 'border border-ob-line text-ink hover:border-neon/60'
                }`}
              >
                {p.name === 'FREE' ? 'Descargar gratis' : `Quiero ${p.name}`}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {PASSES.map((p) => (
            <div key={p.name} className="gk-reveal flex items-center justify-between gap-6 rounded-xl border border-ob-line bg-ob-panel px-7 py-5">
              <div>
                <p className="font-display font-bold text-ink">{p.name}</p>
                <p className="mt-1 text-sm text-ink-soft">{p.text}</p>
              </div>
              <p className="font-display text-3xl font-bold text-cyan">{p.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="preguntas" className="py-24 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionTitle eyebrow="Preguntas" title="Lo que todos preguntan" />
        <div className="mt-12 space-y-3">
          {FAQS.map((f, i) => (
            <details key={f.q} className="gk-reveal group rounded-xl border border-ob-line bg-ob-panel open:border-neon/50" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-display font-bold text-ink">
                {f.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-ink-soft transition group-open:rotate-180 group-open:text-neon-hi" />
              </summary>
              <p className="px-6 pb-6 leading-relaxed text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="px-5 pb-24 sm:px-8">
      <div className="gk-reveal gk-corner relative isolate mx-auto max-w-6xl overflow-hidden rounded-2xl border border-neon/40 px-6 py-16 text-center sm:px-12 sm:py-20">
        <img src="./assets/banner-roblox-duel-pro.webp" alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ob/70 via-ob/85 to-ob" />
        <img src="./galactk-logo.png" alt="" className="mx-auto h-20 w-20 drop-shadow-[0_0_30px_rgba(157,78,221,0.9)]" />
        <h2 className="mx-auto mt-6 max-w-3xl font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
          Deja de abrir cuatro programas para un solo directo.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-ink-soft">Descárgala gratis, arma tu pantalla en minutos y haz que tu audiencia sea parte del juego.</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <DownloadButton big />
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-ob-line bg-ob/70 px-7 py-4 font-display font-bold text-ink transition hover:border-cyan/60"
          >
            <MessageCircle className="h-5 w-5 text-cyan" /> Pedir ayuda
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer({ version }: { version: string }) {
  return (
    <footer className="border-t border-ob-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-2.5">
            <img src="./galactk-logo.png" alt="" className="h-8 w-8" />
            <span className="font-display font-bold text-ink">Galactik App</span>
            <span className="font-mono text-xs text-ink-soft">v{version}</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">App de escritorio para Windows, hecha en Perú para creadores de TikTok LIVE.</p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-ink-soft">
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-ink">
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
          <span className="flex items-center gap-2">
            <Disc3 className="h-4 w-4" /> Discord: {DISCORD_USER}
          </span>
          <a href={DOWNLOAD_URL} className="flex items-center gap-2 hover:text-ink">
            <Download className="h-4 w-4" /> Descargar
          </a>
        </div>
      </div>
      <div className="border-t border-ob-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-ink-soft sm:px-8 md:flex-row md:justify-between">
          <p>
            Hecho con <Heart className="inline h-3 w-3 text-live" /> por GZ7 · © {new Date().getFullYear()}
          </p>
          <p>Herramienta independiente, sin afiliación oficial con TikTok, Mojang, Roblox ni Rockstar Games.</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const version = useVersion();
  useReveal();
  return (
    <div className="min-h-screen bg-ob font-sans text-ink antialiased">
      <Nav version={version} />
      <main>
        <Hero version={version} />
        <Features />
        <Showcase />
        <Games />
        <Story />
        <HowItWorks />
        <Plans />
        <Faq />
        <FinalCta />
      </main>
      <Footer version={version} />
    </div>
  );
}
