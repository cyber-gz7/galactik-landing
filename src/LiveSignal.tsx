import { useEffect, useRef, useState } from 'react';
import { Gift, Music2, Skull } from 'lucide-react';

type Mode = 'gift' | 'deaths' | 'song';

const BUTTONS: { id: Mode; label: string; icon: typeof Gift }[] = [
  { id: 'gift', label: 'Enviar regalo', icon: Gift },
  { id: 'deaths', label: '100 muertes', icon: Skull },
  { id: 'song', label: 'Pedir canción', icon: Music2 },
];

const GIFTS = [
  { img: './gifts/galaxy-1000-coins.webp', name: 'Galaxia', user: '@luna.gamer' },
  { img: './gifts/leon-the-kitten-4888-coins.webp', name: 'León', user: '@kevin.plays' },
  { img: './gifts/rose-1-coins.webp', name: 'Rosa', user: '@mafer_tk' },
];

export default function LiveSignal() {
  const [mode, setMode] = useState<Mode>('gift');
  const [shot, setShot] = useState(0);
  const [deaths, setDeaths] = useState(97);
  const [giftIdx, setGiftIdx] = useState(0);
  const touched = useRef(false);

  const fire = (m: Mode) => {
    setMode(m);
    setShot((s) => s + 1);
    if (m === 'gift') setGiftIdx((i) => (i + 1) % GIFTS.length);
    if (m === 'deaths') setDeaths((d) => (d >= 100 ? 97 : d + 1));
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const order: Mode[] = ['gift', 'deaths', 'deaths', 'deaths', 'song'];
    let i = 0;
    const t = window.setInterval(() => {
      if (touched.current) return;
      i = (i + 1) % order.length;
      fire(order[i]);
    }, 2600);
    return () => window.clearInterval(t);
  }, []);

  const press = (m: Mode) => {
    touched.current = true;
    fire(m);
  };

  const gift = GIFTS[giftIdx];
  const finished = deaths >= 100;

  return (
    <div className="gk-panel gk-corner relative rounded-xl p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">
        <span>Simulador · pruébalo</span>
        <span className="flex items-center gap-2 text-live">
          <span className="gk-blink h-2 w-2 rounded-full bg-live" /> Live
        </span>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)_28px_minmax(0,112px)] items-center gap-2 sm:grid-cols-[minmax(0,1fr)_80px_170px] sm:gap-3">
        <div className="flex flex-col gap-2.5">
          {BUTTONS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => press(id)}
              className={`group flex items-center gap-2 rounded-lg border px-2 py-2.5 text-left text-xs font-semibold sm:gap-3 sm:px-3 sm:py-3 sm:text-sm transition ${
                mode === id
                  ? 'border-cyan/70 bg-cyan/10 text-ink'
                  : 'border-ob-line bg-ob-raised/60 text-ink-soft hover:border-neon/60 hover:text-ink'
              }`}
            >
              <span
                className={`grid h-7 w-7 shrink-0 place-items-center rounded-md border sm:h-8 sm:w-8 ${
                  mode === id ? 'border-cyan/60 text-cyan' : 'border-ob-line text-neon-hi'
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span className="leading-tight">{label}</span>
            </button>
          ))}
        </div>

        <svg viewBox="0 0 80 160" className="h-40 w-full" aria-hidden="true">
          {[24, 80, 136].map((y, idx) => {
            const active = BUTTONS[idx].id === mode;
            const d = `M0 ${y} C 40 ${y}, 40 80, 80 80`;
            return (
              <g key={y}>
                <path d={d} fill="none" stroke={active ? '#d6a8ff55' : '#26263a'} strokeWidth="1" />
                {active && (
                  <path key={shot} d={d} fill="none" stroke="#d6a8ff" strokeWidth="2.5" strokeLinecap="round" className="gk-pulse" />
                )}
              </g>
            );
          })}
        </svg>

        <div className="relative aspect-[9/16] overflow-hidden rounded-lg border border-ob-line bg-[radial-gradient(circle_at_50%_0%,#1c1030,#07070b_70%)]">
          <div className="absolute inset-x-0 top-0 flex items-center justify-between px-2.5 py-2 font-mono text-[9px] text-ink-soft">
            <span>9:16</span>
            <span>OBS</span>
          </div>

          <div key={`${mode}-${shot}`} className="absolute inset-0 grid place-items-center p-3">
            {mode === 'gift' && (
              <div className="gk-pop flex flex-col items-center text-center">
                <img src={gift.img} alt="" className="h-16 w-16 drop-shadow-[0_0_18px_rgba(157,78,221,0.8)]" />
                <p className="mt-2 font-display text-sm font-bold text-ink">¡Gracias!</p>
                <p className="text-[11px] text-cyan">{gift.user}</p>
                <p className="mt-1 rounded bg-neon/25 px-2 py-0.5 text-[10px] font-semibold text-neon-hi">envió {gift.name}</p>
              </div>
            )}

            {mode === 'deaths' && (
              <div className={`flex flex-col items-center text-center ${finished ? 'gk-shake' : ''}`}>
                <Skull className={`h-7 w-7 ${finished ? 'text-live' : 'text-ink-soft'}`} />
                <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-ink">
                  {deaths}
                  <span className="text-base text-ink-soft">/100</span>
                </p>
                {finished ? (
                  <p className="gk-pop mt-2 rounded bg-live px-2 py-1 font-display text-sm font-bold tracking-widest text-white">FINISH</p>
                ) : (
                  <p className="mt-2 text-[10px] uppercase tracking-widest text-ink-soft">muertes</p>
                )}
              </div>
            )}

            {mode === 'song' && (
              <div className="gk-pop w-full rounded-md border border-cyan/40 bg-ob/80 p-2.5">
                <p className="font-mono text-[9px] uppercase tracking-widest text-cyan">Sonando ahora</p>
                <div className="mt-1.5 flex items-end gap-2">
                  <div className="gk-eq flex h-6 items-end gap-[3px]">
                    {[0, 0.2, 0.4, 0.1].map((d) => (
                      <span key={d} style={{ height: '100%', animationDelay: `${d}s` }} />
                    ))}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-semibold text-ink">Pedido por el chat</p>
                    <p className="truncate text-[10px] text-ink-soft">!cancion · @mod</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <p className="mt-4 font-mono text-[11px] text-ink-soft">
        Regalo → efecto en tu pantalla en <span className="text-cyan">tiempo real</span>.
      </p>
    </div>
  );
}
