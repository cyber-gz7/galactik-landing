import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Crown, Flame, Gift, Heart, ListChecks, Pickaxe, Play, Radio, Swords, Trophy, Zap } from 'lucide-react';

const G = (n: string) => `./gifts/${n}.webp`;

function useTick(ms: number) {
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setT((v) => v + 1), ms);
    return () => window.clearInterval(id);
  }, [ms]);
  return t;
}

function Stat({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink-soft">{label}</p>
      <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-ink">{children}</p>
    </div>
  );
}

function Card({ icon, title, sub, children, right }: { icon: ReactNode; title: string; sub: string; children: ReactNode; right?: ReactNode }) {
  return (
    <div className="relative rounded-xl border border-neon/25 bg-[linear-gradient(180deg,rgba(157,78,221,0.10),rgba(16,16,24,0.9))] p-4 sm:p-5">
      <span className="absolute left-5 top-0 h-px w-10 bg-neon-hi" />
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-neon/40 bg-neon/15 text-neon-hi">{icon}</span>
          <div>
            <p className="font-display text-base font-bold text-ink">{title}</p>
            <p className="text-xs text-ink-soft">{sub}</p>
          </div>
        </div>
        {right}
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function PanelHead({ icon, title, sub, live }: { icon: ReactNode; title: string; sub: string; live: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <span className="relative grid h-11 w-11 place-items-center rounded-xl border border-neon/50 bg-neon/20 text-neon-hi shadow-[0_0_24px_-6px_rgba(157,78,221,1)]">
        {icon}
        <span className={`absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-ob ${live ? 'bg-[#22e39a] shadow-[0_0_10px_#22e39a]' : 'bg-ink-soft'}`} />
      </span>
      <div>
        <p className="font-display text-2xl font-bold leading-none text-ink">{title}</p>
        <p className="mt-1 text-xs text-ink-soft">{sub}</p>
      </div>
    </div>
  );
}

function Floaty({ id, text, side }: { id: number; text: string; side: 'l' | 'r' }) {
  return (
    <span
      key={id}
      className={`gk-float-up pointer-events-none absolute top-1/3 font-display text-lg font-bold ${side === 'l' ? 'left-1/4 text-[#ff6fa8]' : 'right-1/4 text-neon-hi'}`}
    >
      {text}
    </span>
  );
}

export function RobloxMock() {
  const t = useTick(900);
  const rosas = (t * 3) % 61;
  const ggs = (t * 4 + 7) % 67;
  const wins = Math.min(7, Math.floor(t / 6) % 8);
  const total = rosas + ggs || 1;
  const lead = rosas === ggs ? 'Empate' : rosas > ggs ? 'Ganan Villanos' : 'Ganan Héroes';
  return (
    <div className="space-y-4">
      <PanelHead icon={<Swords className="h-5 w-5" />} title="Roblox GvG" sub="Encendido · los regalos suman al duelo en vivo" live />
      <div className="flex flex-wrap gap-6">
        <Stat label="Wins">
          {wins}<span className="text-sm text-ink-soft"> / 7</span>
        </Stat>
        <Stat label="Rosas vs GGs">
          <span className="text-[#ff6fa8]">{rosas}</span> <span className="text-ink-soft">·</span> <span className="text-neon-hi">{ggs}</span>
        </Stat>
        <Stat label="Regalos activos">
          6<span className="text-sm text-ink-soft"> / 6</span>
        </Stat>
      </div>

      <Card icon={<Trophy className="h-4 w-4" />} title="Marcador de wins" sub="Los botones suman o restan wins al momento.">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-xl border border-[#f5c451]/50 bg-[#f5c451]/10 text-[#f5c451]">
              <Trophy className="h-6 w-6" />
            </span>
            <p className="font-display text-4xl font-bold text-[#f5c451]">
              {wins}
              <span className="text-2xl text-ink-soft"> / 7</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {['-15', '-3', '-1'].map((v) => (
              <span key={v} className="rounded-md border border-[#ff4d7d]/40 bg-[#ff4d7d]/10 px-2.5 py-1 text-xs font-bold text-[#ff8fae]">{v}</span>
            ))}
            {['+1', '+3', '+15'].map((v) => (
              <span key={v} className="rounded-md border border-[#22e39a]/40 bg-[#22e39a]/10 px-2.5 py-1 text-xs font-bold text-[#6ff0bf]">{v}</span>
            ))}
          </div>
        </div>
      </Card>

      <Card icon={<Swords className="h-4 w-4" />} title="Rosas vs GGs" sub="Los regalos de TikTok suman solos.">
        <div className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-3">
          <Floaty id={t} text="+3" side="l" />
          <Floaty id={t + 1000} text="+4" side="r" />
          <div className="rounded-xl border border-[#ff6fa8]/40 bg-[#ff6fa8]/[0.07] p-3 text-center">
            <p className="text-[11px] font-bold text-[#ff8fbd]">Rosas · Villanos</p>
            <div className="mt-2 flex items-center justify-center gap-2">
              <img src={G('rose-1-coins')} alt="" className="h-10 w-10" />
              <p className="font-display text-3xl font-bold tabular-nums text-ink">{rosas}</p>
            </div>
          </div>
          <div className="flex flex-col items-center">
            <Flame className="h-4 w-4 text-[#ff9a3d]" />
            <span className="grid h-11 w-11 place-items-center rounded-full border border-neon/60 bg-ob font-display text-sm font-bold text-ink shadow-[0_0_20px_-4px_rgba(157,78,221,1)]">VS</span>
          </div>
          <div className="rounded-xl border border-neon/50 bg-neon/[0.09] p-3 text-center">
            <p className="text-[11px] font-bold text-neon-hi">GGs · Héroes</p>
            <div className="mt-2 flex items-center justify-center gap-2">
              <img src={G('gg-1-coins')} alt="" className="h-10 w-10" />
              <p className="font-display text-3xl font-bold tabular-nums text-ink">{ggs}</p>
            </div>
          </div>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-ob-line">
          <div className="h-full rounded-full bg-gradient-to-r from-[#ff6fa8] via-neon to-neon-hi transition-all duration-700" style={{ width: `${(rosas / total) * 100}%` }} />
        </div>
        <p className="mt-2 text-center text-xs font-bold text-[#f5c451]">{lead}</p>
      </Card>
    </div>
  );
}

const MC_RULES = [
  { gift: 'rose-1-coins', name: 'Rosa', coins: 1, effect: 'Triple rayo', cmd: '1 comando' },
  { gift: 'gg-1-coins', name: 'GG', coins: 1, effect: '3 TNT que te persiguen', cmd: '1 comando' },
  { gift: 'galaxy-1000-coins', name: 'Galaxia', coins: 1000, effect: 'Jefe: Wither', cmd: '3 comandos' },
  { gift: 'leon-the-kitten-4888-coins', name: 'León', coins: 4888, effect: 'Lluvia de zombis de netherite', cmd: '2 comandos' },
  { gift: 'money-gun-500-coins', name: 'Pistola de dinero', coins: 500, effect: '+2 tótems', cmd: '1 comando' },
];
const USERS = ['@luna.gamer', '@kevin.plays', '@mafer_tk', '@zeta.live', '@nico_mc'];

export function MinecraftMock() {
  const t = useTick(1400);
  const hot = t % MC_RULES.length;
  const log = Array.from({ length: 3 }, (_, i) => {
    const k = t - i;
    return k < 0 ? null : { id: k, rule: MC_RULES[((k % MC_RULES.length) + MC_RULES.length) % MC_RULES.length], user: USERS[((k * 2) % USERS.length + USERS.length) % USERS.length] };
  }).filter(Boolean) as { id: number; rule: (typeof MC_RULES)[number]; user: string }[];
  return (
    <div className="space-y-4">
      <PanelHead icon={<Pickaxe className="h-5 w-5" />} title="Minecraft" sub="Vincula tu servidor y elige qué pasa con cada regalo." live />
      <div className="flex flex-wrap gap-6">
        <Stat label="En cola">{t % 3}</Stat>
        <Stat label="Disparos">{t * 2 + 14}</Stat>
        <Stat label="Reglas">{MC_RULES.length}</Stat>
        <Stat label="Latencia">
          {38 + ((t * 7) % 20)}
          <span className="text-sm text-ink-soft"> ms</span>
        </Stat>
      </div>

      <Card
        icon={<ListChecks className="h-4 w-4" />}
        title="Mis reglas"
        sub="Qué pasa en Minecraft con cada regalo."
        right={
          <p className="text-right font-display text-2xl font-bold text-[#f5c451]">
            {MC_RULES.length}/{MC_RULES.length}
          </p>
        }
      >
        <div className="divide-y divide-ob-line overflow-hidden rounded-lg border border-ob-line">
          {MC_RULES.map((r, i) => (
            <div key={r.name} className={`relative flex items-center gap-3 px-3 py-2.5 transition-colors duration-300 ${i === hot ? 'bg-neon/15' : 'bg-ob/40'}`}>
              <span className={`absolute inset-y-1 left-0 w-[3px] rounded-full ${i === hot ? 'bg-neon-hi shadow-[0_0_10px_#b76eff]' : 'bg-neon/40'}`} />
              <img src={G(r.gift)} alt="" className="ml-1 h-8 w-8" />
              <div className="w-20 shrink-0 sm:w-28">
                <p className="truncate text-sm font-bold text-ink">{r.name}</p>
                <p className="font-mono text-[10px] font-bold text-[#f5c451]">{r.coins} monedas</p>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-neon-hi">{r.effect}</p>
                <p className="text-[10px] text-ink-soft">{r.cmd}</p>
              </div>
              <span className="relative h-5 w-9 shrink-0 rounded-full bg-neon">
                <span className="absolute right-0.5 top-0.5 h-4 w-4 rounded-full bg-white" />
              </span>
              <span className={`hidden items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-bold sm:flex ${i === hot ? 'border-neon-hi text-ink' : 'border-ob-line text-ink-soft'}`}>
                <Play className="h-3 w-3" /> Probar
              </span>
            </div>
          ))}
        </div>
      </Card>

      <div className="rounded-xl border border-ob-line bg-ob/70 p-3 font-mono text-[11px]">
        {log.map((l) => (
          <p key={l.id} className="gk-pop flex items-center gap-2 py-0.5 text-ink-soft">
            <Zap className="h-3 w-3 shrink-0 text-neon-hi" />
            <span className="truncate">
              <span className="text-ink">{l.user}</span> envió {l.rule.name} → <span className="text-neon-hi">{l.rule.effect}</span>
            </span>
          </p>
        ))}
      </div>
    </div>
  );
}

const DONORS = [
  { u: 'luna.gamer', c: 4888 },
  { u: 'kevin.plays', c: 3120 },
  { u: 'mafer_tk', c: 2400 },
  { u: 'zeta.live', c: 1750 },
  { u: 'nico_mc', c: 990 },
];

export function OverlaysMock() {
  const t = useTick(1600);
  const ranked = DONORS.map((d, i) => ({ ...d, c: d.c + ((t * (i + 3) * 137) % 2600) })).sort((a, b) => b.c - a.c);
  const taps = (t * 830) % 10000;
  const alertGift = [
    { g: 'galaxy-1000-coins', n: 'Galaxia' },
    { g: 'leon-the-kitten-4888-coins', n: 'León' },
    { g: 'flying-jets-5000-coins', n: 'Jets' },
  ][t % 3];
  return (
    <div className="grid gap-4 md:grid-cols-[1.1fr_1fr]">
      <div className="rounded-xl border border-neon/30 bg-[radial-gradient(circle_at_30%_0%,rgba(157,78,221,0.35),rgba(10,8,18,0.95)_65%)] p-5">
        <p className="flex items-center gap-2 font-display text-lg font-bold text-ink">
          <Crown className="h-5 w-5 text-[#f5c451]" /> Top donadores
        </p>
        <p className="font-mono text-[10px] uppercase tracking-widest text-ink-soft">Por directo · en vivo</p>
        <ol className="mt-4 space-y-2">
          {ranked.map((d, i) => (
            <li
              key={d.u}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all duration-500 ${
                i === 0 ? 'border border-[#f5c451]/50 bg-[#f5c451]/10' : 'border border-ob-line bg-ob/50'
              }`}
            >
              <span className={`w-5 font-display text-sm font-bold ${i === 0 ? 'text-[#f5c451]' : 'text-ink-soft'}`}>{i + 1}</span>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-neon to-[#ff6fa8] text-xs font-bold text-white">
                {d.u[0].toUpperCase()}
              </span>
              <span className="min-w-0 flex-1 truncate text-sm font-semibold text-ink">@{d.u}</span>
              {i === 0 && <Flame className="h-4 w-4 text-[#ff9a3d]" />}
              <span className="font-mono text-xs font-bold tabular-nums text-[#f5c451]">{d.c.toLocaleString('es-PE')}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex flex-col gap-4">
        <div key={t} className="gk-pop relative overflow-hidden rounded-xl border border-neon/40 bg-[radial-gradient(circle_at_50%_30%,rgba(183,110,255,0.45),rgba(10,8,18,0.95)_70%)] p-5 text-center">
          <img src={G(alertGift.g)} alt="" className="mx-auto h-20 w-20 drop-shadow-[0_0_24px_rgba(183,110,255,0.9)]" />
          <p className="mt-2 font-display text-xl font-bold text-ink">¡Gracias, @{ranked[0].u}!</p>
          <p className="text-sm text-neon-hi">envió {alertGift.n}</p>
        </div>

        <div className="rounded-xl border border-ob-line bg-ob/60 p-4">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-[#ff4fa3] to-neon text-white shadow-[0_0_18px_rgba(255,79,163,0.6)]">
              <Heart className="h-5 w-5 fill-white" />
            </span>
            <div className="flex-1">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#ff8fc8]">Tap taps</p>
              <p className="font-display text-2xl font-bold tabular-nums text-ink">
                {taps.toLocaleString('es-PE')}
                <span className="text-sm text-ink-soft"> / 10.000</span>
              </p>
            </div>
            <span className="rounded-full bg-neon px-2.5 py-1 text-[11px] font-bold text-white">+1 WIN</span>
          </div>
          <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-ob-line">
            <div className="h-full rounded-full bg-gradient-to-r from-[#ff4fa3] to-neon-hi transition-all duration-700" style={{ width: `${taps / 100}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function HoloWindow({ title, children }: { title: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setTilt({ x: ((e.clientY - r.top) / r.height - 0.5) * -4, y: ((e.clientX - r.left) / r.width - 0.5) * 6 });
  };
  return (
    <div className="[perspective:1600px]">
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        className="gk-holo gk-corner relative overflow-hidden rounded-2xl border border-neon/40 bg-[#0b0a14]/95 shadow-[0_50px_140px_-30px_rgba(157,78,221,0.75)] transition-transform duration-300 ease-out"
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      >
        <div className="flex items-center gap-2 border-b border-neon/20 bg-neon/[0.06] px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 font-mono text-xs text-ink-soft">Galactik App — {title}</span>
          <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#22e39a]">
            <Radio className="h-3 w-3" /> conectado
          </span>
        </div>
        <div className="relative p-4 sm:p-6">{children}</div>
      </div>
    </div>
  );
}

export const MOCK_TABS = [
  { id: 'roblox', label: 'Roblox GvG', icon: Swords, title: 'Duelo de regalos en vivo', text: 'Rosas contra GGs, marcador de wins y tap taps. Los regalos suman solos y el chat ve quién va ganando.', Comp: RobloxMock },
  { id: 'minecraft', label: 'Minecraft', icon: Pickaxe, title: 'Cada regalo, un efecto', text: 'Rayos, TNT, jefes y tótems en tu servidor. Pruebas cada regla con un clic y ves todo lo que llega.', Comp: MinecraftMock },
  { id: 'overlays', label: 'Overlays', icon: Gift, title: 'Tu pantalla se mueve sola', text: 'Top de donadores con corona, alertas que entran con efecto y metas de tap taps, listos para OBS o TikTok LIVE Studio.', Comp: OverlaysMock },
] as const;
