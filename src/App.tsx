import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowRight, Check, Copy, Menu, Plus, X } from 'lucide-react'
import { media } from './media'
import { AndroidPortal } from './AndroidPortal'
import { contact, download, faqs, gifts, guides, modules, nav, plans, reactions, releases, shots, site, steps, support } from './content'

const tint = (accent: string) => ({ '--accent': accent }) as CSSProperties

function Logo() {
  return (
    <a className="logo" href="#inicio">
      <img src={media('./marca.svg')} width="34" height="34" alt="" />
      TikPrime
    </a>
  )
}

/** En PC descarga; en el celular copia el enlace, porque el instalador es de Windows. */
function Get({ quiet = false }: { quiet?: boolean }) {
  const [state, setState] = useState<'idle' | 'copied' | 'manual'>('idle')
  useEffect(() => {
    if (state !== 'copied') return
    const id = setTimeout(() => setState('idle'), 3500)
    return () => clearTimeout(id)
  }, [state])
  async function copy() {
    try {
      await navigator.clipboard.writeText(site)
      setState('copied')
    } catch {
      setState('manual')
    }
  }
  return (
    <>
      <a className={'btn on-pc ' + (quiet ? 'quiet' : 'solid')} href={download} data-event="windows">
        Descargar gratis
      </a>
      <button type="button" className={'btn on-phone ' + (quiet ? 'quiet' : 'solid')} onClick={() => void copy()}>
        {state === 'copied' ? <Check size={18} /> : <Copy size={18} />}
        <span aria-live="polite">{state === 'copied' ? 'Enlace copiado' : 'Copiar enlace para mi PC'}</span>
      </button>
      {state === 'manual' && <input className="on-phone" readOnly aria-label="Enlace para tu PC" value={site} onFocus={(e) => e.currentTarget.select()} />}
    </>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const scroll = () => setSolid(window.scrollY > 24)
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    scroll()
    window.addEventListener('scroll', scroll, { passive: true })
    document.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('scroll', scroll)
      document.removeEventListener('keydown', key)
    }
  }, [])
  return (
    <header className={solid || open ? 'solid-bar' : ''}>
      <div className="wrap bar">
        <Logo />
        <nav id="menu" className={open ? 'open' : ''} aria-label="Principal" onClick={() => setOpen(false)}>
          {nav.map(([text, id]) => (
            <a key={id} href={'#' + id}>{text}</a>
          ))}
          <a href={support} target="_blank" rel="noreferrer">Soporte</a>
        </nav>
        <a className="btn solid small on-pc" href={download} data-event="windows-nav">Descargar</a>
        <button type="button" className="burger" aria-controls="menu" aria-expanded={open} aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

/** La portada funciona como la pantalla de inicio de la app: eliges un módulo y todo cambia. */
function Hero({ version }: { version: string }) {
  const [index, setIndex] = useState(0)
  const rail = useRef<HTMLDivElement>(null)
  const item = modules[index]
  function move(e: React.KeyboardEvent) {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const next = (index + step + modules.length) % modules.length
    setIndex(next)
    rail.current?.querySelectorAll('button')[next]?.focus()
  }
  return (
    <section id="inicio" className="hero" style={tint(item.accent)}>
      <div className="stage-art" aria-hidden>
        <img key={item.id} src={media(`./arte/${item.id}-hero.webp`)} width="1280" height="720" fetchPriority="high" alt="" />
      </div>
      <div className="wrap hero-copy" key={item.id}>
        <p className="kicker">{item.kicker}</p>
        {index === 0 ? <h1>{item.title}</h1> : <h2 className="as-title">{item.title}</h2>}
        <p className="lead">{item.text}</p>
      </div>
      <div className="wrap hero-actions">
        <Get />
        <a className="btn quiet" href="#prueba">Ver cómo funciona</a>
        <small>Windows 10 y 11 · Versión {version} · Sin tarjeta</small>
      </div>
      <div className="wrap rail" ref={rail} role="group" aria-label="Herramientas de TikPrime" onKeyDown={move}>
        {modules.map((m, n) => (
          <button key={m.id} type="button" aria-pressed={n === index} style={tint(m.accent)} onClick={() => setIndex(n)}>
            <img src={media(`./arte/${m.id}-tile.webp`)} alt="" loading={n < 7 ? 'eager' : 'lazy'} />
            <span>{m.name}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

/** Una regla de la app contada como frase, con el resultado al lado. */
function Try() {
  const [gift, setGift] = useState(0)
  const [reaction, setReaction] = useState(0)
  const [shot, setShot] = useState(0)
  const g = gifts[gift]
  const r = reactions[reaction]
  const pick = (set: (n: number) => void, n: number) => {
    set(n)
    setShot((s) => s + 1)
  }
  return (
    <section id="prueba" className="wrap block try" style={tint(r.accent)}>
      <div className="sentence">
        <h2>Así se arma una regla</h2>
        <p className="say">Cuando me manden</p>
        <div className="choices" role="group" aria-label="Regalo">
          {gifts.map((x, n) => (
            <button key={x.name} type="button" aria-pressed={n === gift} onClick={() => pick(setGift, n)}>
              <img src={media(`./gifts/${x.file}.webp`)} width="36" height="36" alt="" />
              {x.name}
            </button>
          ))}
        </div>
        <p className="say">quiero que</p>
        <div className="choices" role="group" aria-label="Reacción">
          {reactions.map((x, n) => (
            <button key={x.id} type="button" aria-pressed={n === reaction} onClick={() => pick(setReaction, n)}>{x.label}</button>
          ))}
        </div>
        <button type="button" className="btn solid" onClick={() => setShot((s) => s + 1)}>Probar</button>
        <p className="hint">En la app es igual: eliges el regalo, eliges qué pasa y pulsas «Probar». {r.note}.</p>
      </div>
      <div className="phone" role="img" aria-label={`Ejemplo: ${g.who} envía ${g.one} ${g.name}. ${r.line(g)}`}>
        <div className="live"><b>LIVE</b><span>Tu directo</span></div>
        <div key={shot + r.id + g.name} className="burst">
          <img src={media(`./arte/${r.art}-tile.webp`)} alt="" />
          <strong>{r.line(g)}</strong>
        </div>
        <div key={'c' + shot + g.name} className="sent">
          <img src={media(`./gifts/${g.file}.webp`)} width="38" height="38" alt="" />
          <span><b>{g.who}</b> envió {g.one} {g.name}</span>
        </div>
      </div>
    </section>
  )
}

function Inside() {
  const [index, setIndex] = useState(0)
  const s = shots[index]
  return (
    <section id="dentro" className="wrap block">
      <div className="split-head">
        <h2>Así se ve por dentro</h2>
        <div className="tabs" role="group" aria-label="Pantallas de la app">
          {shots.map((x, n) => (
            <button key={x.id} type="button" aria-pressed={n === index} onClick={() => setIndex(n)}>{x.tab}</button>
          ))}
        </div>
      </div>
      <figure className="window">
        <img key={s.id} src={media(`./capturas/${s.id}.webp`)} width="1600" height="832" loading="lazy" alt={`TikPrime, pantalla ${s.tab}`} />
        <figcaption aria-live="polite"><b>{s.title}</b> {s.text}</figcaption>
      </figure>
    </section>
  )
}

function Compare() {
  const [cut, setCut] = useState(50)
  return (
    <figure className="compare" style={{ '--cut': cut + '%' } as CSSProperties}>
      <div className="frames">
        <img src={media('./celular/antes.webp')} width="1360" height="760" loading="lazy" alt="Imagen de 720p estirada, con bordes suaves" />
        <img className="after" src={media('./celular/despues.webp')} width="1360" height="760" loading="lazy" alt="La misma imagen agrandada por la PC, con bordes nítidos" />
        <span className="tag left">Solo estirada</span>
        <span className="tag right">Con TikPrime</span>
        <i aria-hidden />
        <input type="range" min="0" max="100" value={cut} onChange={(e) => setCut(Number(e.target.value))} aria-label="Comparar antes y después" />
      </div>
      <figcaption>Imagen de prueba enviada a 720p. La PC la agranda y define los bordes; no inventa detalle que el celular no captó.</figcaption>
    </figure>
  )
}

function Phone() {
  return (
    <section id="celular" className="block cel" style={tint('#7DD3FC')}>
      <div className="wrap cel-grid">
        <div>
          <p className="kicker">App para Android</p>
          <h2>TikPrimeCel: tu celular como cámara o capturadora</h2>
          <ul className="facts">
            <li><b>La calidad se elige una sola vez, en la PC.</b> El celular la recibe y cambia al momento.</li>
            <li><b>La PC hace el trabajo pesado.</b> Agranda la imagen con nitidez, hasta 4K si tu tarjeta de video alcanza.</li>
            <li><b>Va directo a tu PC.</b> Por Wi-Fi o cable USB, sin gastar internet.</li>
          </ul>
        </div>
        <AndroidPortal />
        <Compare />
      </div>
    </section>
  )
}

function Guides() {
  return (
    <section id="guias" className="wrap block">
      <h2>De cero a tu primer directo</h2>
      <ol className="steps">
        {steps.map(([title, text]) => (
          <li key={title}><h3>{title}</h3><p>{text}</p></li>
        ))}
      </ol>
      <div className="fold">
        {guides.map((g) => (
          <details key={g.title} name="guia">
            <summary>{g.title}<Plus aria-hidden /></summary>
            <ol>{g.steps.map((x) => <li key={x}>{x}</li>)}</ol>
            <p className="hint">{g.tip}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function Plans() {
  const [yearly, setYearly] = useState(false)
  return (
    <section id="planes" className="wrap block">
      <div className="split-head">
        <h2>Empieza gratis. Paga si te sirve.</h2>
        <div className="tabs" role="group" aria-label="Periodo de pago">
          <button type="button" aria-pressed={!yearly} onClick={() => setYearly(false)}>Mensual</button>
          <button type="button" aria-pressed={yearly} onClick={() => setYearly(true)}>Anual</button>
        </div>
      </div>
      <div className="plans">
        {plans.map((p) => {
          const price = yearly ? p.year : p.month
          const saved = p.month * 12 - p.year
          return (
            <article key={p.id} className={p.id === 'Pro' ? 'best' : ''}>
              <h3>{p.id}</h3>
              <p>{p.tag}</p>
              <strong className="price">{price ? `US$ ${price}` : 'US$ 0'}{price > 0 && <small>{yearly ? ' al año' : ' al mes'}</small>}</strong>
              <span className="saved">{yearly && saved > 0 ? `Ahorras US$ ${saved} frente a 12 meses` : '\u00a0'}</span>
              <ul>{p.items.map((x) => <li key={x}><Check size={17} aria-hidden />{x}</li>)}</ul>
              {p.month ? (
                <a className={'btn ' + (p.id === 'Pro' ? 'solid' : 'quiet')} target="_blank" rel="noreferrer" data-event={'plan-' + p.id}
                  href={contact(`Quiero activar ${p.id} por US$ ${price} ${yearly ? 'al año' : 'al mes'}.`)}>
                  Quiero {p.id}
                </a>
              ) : (
                <Get quiet />
              )}
            </article>
          )
        })}
      </div>
      <p className="passes">
        ¿Solo un directo especial? Prueba PRO{' '}
        <a href={contact('Quiero el pase Pro de 24 horas por US$ 1.')} target="_blank" rel="noreferrer">24 horas por US$ 1</a> o{' '}
        <a href={contact('Quiero el pase Pro de 7 días por US$ 5.')} target="_blank" rel="noreferrer">7 días por US$ 5</a>. Los pagos se activan por WhatsApp.
      </p>
    </section>
  )
}

function App() {
  const [version, setVersion] = useState('4.0.0')
  useEffect(() => {
    if (window.galactikAssets) return
    const ctrl = new AbortController()
    fetch(releases, { signal: ctrl.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((info: { tag_name?: string } | null) => {
        const tag = info?.tag_name ?? ''
        if (/^v?\d+\.\d+\.\d+$/.test(tag)) setVersion(tag.replace(/^v/, ''))
      })
      .catch(() => {})
    return () => ctrl.abort()
  }, [])
  return (
    <>
      <a className="skip" href="#prueba">Ir al contenido</a>
      <Header />
      <main>
        <Hero version={version} />
        <Try />
        <Inside />
        <Phone />
        <Guides />
        <Plans />
        <section id="preguntas" className="wrap block faq">
          <div>
            <h2>Preguntas</h2>
            <a href={support} target="_blank" rel="noreferrer">Escríbenos por WhatsApp <ArrowRight size={17} aria-hidden /></a>
          </div>
          <div className="fold">
            {faqs.map(([q, a], n) => (
              <details key={q} open={n === 0}><summary>{q}<Plus aria-hidden /></summary><p>{a}</p></details>
            ))}
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap foot">
          <Logo />
          <a href={support} target="_blank" rel="noreferrer">WhatsApp</a>
          <span>Discord: cj7_tutoriales</span>
          <span>Hecho en Perú por GZ7</span>
          <small>TikPrime es el nuevo nombre de Galactik App. Herramienta independiente, sin afiliación con TikTok, Mojang, Roblox ni Rockstar Games.</small>
        </div>
      </footer>
    </>
  )
}
export default App
