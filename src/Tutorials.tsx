import { useState } from 'react'
import { ArrowRight, BookOpen, Lightbulb, Play, Smartphone } from 'lucide-react'
import { media } from './media'
import { tutorials, type TutorialItem } from './content'

const CATEGORIES = ['Todos', 'Primeros pasos', 'OBS y Alertas', 'Juegos', 'Celular Studio'] as const
type CategoryFilter = (typeof CATEGORIES)[number]

function isAllowedEmbed(url: string): boolean {
  return (
    url.startsWith('https://www.youtube-nocookie.com/embed/') ||
    url.startsWith('https://www.youtube.com/embed/')
  )
}

export function Tutorials({ open }: { open: (item: TutorialItem) => void }) {
  const [filter, setFilter] = useState<CategoryFilter>('Todos')
  const visible = filter === 'Todos' ? tutorials : tutorials.filter((t) => t.category === filter)

  return (
    <section id="tutoriales" className="wrap block">
      <div className="tutorials-head">
        <div>
          <div className="kicker">
            <BookOpen size={18} /> Centro de tutoriales
          </div>
          <h2>
            Aprende a dominar <em>Galactik.</em>
          </h2>
        </div>
        <p className="tutorials-lead">
          Guías cortas paso a paso y videos para configurar OBS, alertas, juegos y Galactik Cam antes de salir en vivo.
        </p>
      </div>

      <div className="panel-tabs tutorial-filters" role="group" aria-label="Filtrar tutoriales por tema">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            aria-pressed={filter === cat}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="tutorials-grid">
        {visible.map((item) => {
          const hasVideo = Boolean(item.video || item.youtubeEmbed)
          return (
            <button
              key={item.id}
              type="button"
              className="tutorial-card"
              onClick={() => open(item)}
            >
              <div className="tutorial-thumb">
                <img
                  loading="lazy"
                  src={media('./shots/' + item.shot + '.webp')}
                  alt={'Vista previa de ' + item.title}
                />
                <span className="tutorial-badge">
                  {hasVideo ? <Play size={13} fill="currentColor" /> : <BookOpen size={13} />}
                  {hasVideo ? 'Video + Guía' : 'Guía'}
                </span>
                <span className="tutorial-duration">{item.duration}</span>
              </div>
              <div className="tutorial-body">
                <div className="tutorial-meta">
                  <span>{item.category}</span>
                  <i />
                  <span>{item.level}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <div className="tutorial-foot">
                  <span>{item.steps.length} pasos</span>
                  <strong>
                    Ver tutorial <ArrowRight size={15} />
                  </strong>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export function TutorialDetail({
  item,
  close
}: {
  item: TutorialItem
  close: () => void
}) {
  const safeEmbed = item.youtubeEmbed && isAllowedEmbed(item.youtubeEmbed) ? item.youtubeEmbed : ''

  return (
    <article className="tutorial-modal">
      <div className="tutorial-media">
        {item.video ? (
          <video
            controls
            playsInline
            autoPlay
            poster={media(item.poster ?? './art/poster.jpg')}
            src={media(item.video)}
            aria-label={item.title}
          >
            {item.captions && (
              <track kind="captions" srcLang="es" label="Español" src={media(item.captions)} />
            )}
          </video>
        ) : safeEmbed ? (
          <iframe
            src={safeEmbed}
            title={item.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            sandbox="allow-scripts allow-same-origin allow-presentation"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <img src={media('./shots/' + item.shot + '.webp')} alt={'Captura de ' + item.title} />
        )}
      </div>

      <div className="tutorial-detail-body">
        <div className="tutorial-meta">
          <span>{item.category}</span>
          <i />
          <span>{item.level}</span>
          <i />
          <span>{item.duration}</span>
        </div>
        <h3>{item.title}</h3>
        <p>{item.summary}</p>

        <ol className="tutorial-steps">
          {item.steps.map((step, i) => (
            <li key={i}>
              <span>0{i + 1}</span>
              <div>{step}</div>
            </li>
          ))}
        </ol>

        <div className="tutorial-tip">
          <Lightbulb size={18} />
          <p>{item.tip}</p>
        </div>

        {item.id === 'celular-studio' && (
          <a href="#celular" className="button primary tutorial-cta" onClick={close}>
            <Smartphone size={17} /> Ir a descargar GalactikCam.apk
          </a>
        )}
      </div>
    </article>
  )
}
