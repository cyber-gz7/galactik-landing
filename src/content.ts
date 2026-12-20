export const site = 'https://galactik-landing.vercel.app/'
export const download = 'https://github.com/cyber-gz7/galactik-landing/releases/latest/download/Galactik.App_x64-setup.exe'
export const releases = 'https://api.github.com/repos/cyber-gz7/galactik-landing/releases/latest'
export const contact = (topic: string) => 'https://wa.me/@cybergz7?text=' + encodeURIComponent('Hola, me interesa Galactik App. ' + topic)
export const support = contact('¿Me ayudan a configurar mi directo?')
export const nav = [['Funciones','funciones'],['Tutoriales','tutoriales'],['Android','celular'],['Planes','planes'],['Preguntas','preguntas']]
export const gifts = [
  {name:'Rosa', file:'rose-1-coins', who:'Luna', effect:'Rayo activado', description:'Un rayo cruza la escena.'},
  {name:'Galaxia', file:'galaxy-1000-coins', who:'Alex', effect:'Portal abierto', description:'Aparece un portal de energía.'},
  {name:'GG', file:'gg-1-coins', who:'Dani', effect:'+1 victoria', description:'El marcador del equipo suma una victoria.'},
]
export const games = [
  {title:'Minecraft', alt:'Una fortaleza bajo una tormenta violeta', art:'game-minecraft', action:'Invoca un rayo, un jefe o un kit con cada regalo.', shot:'minecraft', cue:'Regalo → Efecto en tu servidor', detail:'Elige una plantilla, asigna un regalo y comprueba la regla antes de salir en vivo. Puedes usar tu servidor o crear uno desde la app.'},
  {title:'Roblox', alt:'Pistas de obstáculos azul y violeta', art:'banner-roblox-duel-pro', action:'Divide el chat en equipos y convierte regalos en puntos.',shot:'roblox',cue:'Rosas contra GGs',detail:'Tú marcas la meta de victorias. Cada equipo suma con sus regalos y el marcador muestra quién va ganando en directo.'},
  {title:'GTA V', alt:'Auto deportivo en una avenida de neón',art:'game-gta',action:'Muestra las tarjetas de acción de tu partida en OBS.',shot:'acciones',cue:'Regalo → Tarjeta de acción',detail:'Configura los eventos que aparecen en tu pantalla y agrega la fuente de navegador a tu transmisión. Esta captura muestra el editor general de acciones.'},
]
export const panels = [
  ['acciones','Acciones','Elige qué pasa con cada regalo','Asocia un regalo, un comentario o un nuevo seguidor a una acción. Guarda perfiles según el juego.'],
  ['voz','Voz del chat','Escucha el chat mientras juegas','Elige la voz, la velocidad y qué mensajes se leen. Los motores locales se ejecutan en tu PC.'],
  ['alertas','Alertas','Pon a tus espectadores en pantalla','Personaliza las alertas de regalo con sonido y video. Con PRO también puedes quitar el fondo con croma.'],
  ['ov-taptaps','Overlays','Lleva la meta al directo','Muestra el progreso de los tap taps, los rankings y el mejor regalo. Copia el enlace a OBS o TikTok LIVE Studio.'],
  ['musica','Música','Deja que el chat elija la canción','Simula un pedido musical y escucha un fragmento de la banda sonora de Galactik.'],
]
export const steps = [
  ['Conecta tu cuenta','Instala Galactik en Windows, crea tu cuenta y escribe tu usuario de TikTok.'],
  ['Elige las reacciones','Asigna un regalo a un efecto y pruébalo antes del directo.'],
  ['Sal en vivo','Añade los overlays como fuente de navegador en OBS o TikTok LIVE Studio.'],
]
export const plans = [
 {name:'Free',price:0,tag:'Para tu primer directo',items:['2 horas al día con cuenta','6 acciones y 6 reglas de Minecraft','Tops y metas con marca de agua']},
 {name:'Plus',price:9,tag:'Para tu juego principal',items:['Hasta 10 horas al día','Roblox o Minecraft completo','Todas las voces estándar','Celular Studio (Android sin cables)','Overlays sin marca de agua']},
 {name:'Pro',price:15,tag:'Para combinar juegos y formatos',items:['Sin límite de horas','Roblox y Minecraft completos','Hasta 30 reglas activas en Minecraft','Música del chat y voces de personaje','Celular Studio (Android sin cables)','Videos propios y alertas con croma']}
]
export interface TutorialItem {
  id: string
  category: 'Primeros pasos' | 'OBS y Alertas' | 'Juegos' | 'Celular Studio'
  title: string
  duration: string
  level: string
  summary: string
  shot: string
  video?: string
  captions?: string
  poster?: string
  youtubeEmbed?: string
  steps: string[]
  tip: string
}
export const tutorials: TutorialItem[] = [
  {
    id: 'inicio',
    category: 'Primeros pasos',
    title: 'Instalación y primer LIVE en Windows',
    duration: '0:53',
    level: 'Básico',
    summary: 'Instala Galactik App, vincula tu cuenta de TikTok sin contraseña y haz tu primera prueba.',
    shot: 'inicio',
    video: './tutorials/inicio.mp4',
    captions: './tutorials/inicio-es.vtt',
    poster: './tutorials/inicio-poster.jpg',
    steps: [
      'Descarga e instala Galactik.App_x64-setup.exe en Windows 10 o 11.',
      'Inicia sesión con tu correo registrado en Galactik App.',
      'Escribe tu @usuario de TikTok sin introducir tu contraseña de TikTok.',
      'Simula un evento de prueba en el panel antes de abrir tu directo.'
    ],
    tip: 'En el plan Free tienes 2 horas diarias para probar overlays y reglas en un directo real.'
  },
  {
    id: 'obs-overlays',
    category: 'OBS y Alertas',
    title: 'Conectar Overlays en OBS y TikTok LIVE Studio',
    duration: '0:58',
    level: 'Básico',
    summary: 'Agrega rankings, metas de tap taps y barras en vivo como Fuente de Navegador.',
    shot: 'overlays-panel',
    video: './tutorials/obs-overlays.mp4',
    captions: './tutorials/obs-overlays-es.vtt',
    poster: './tutorials/obs-overlays-poster.jpg',
    steps: [
      'Copia la URL local http://127.0.0.1:4000/... desde el módulo de Overlays.',
      'Agrega una Fuente de Navegador en OBS Studio o TikTok LIVE Studio.',
      'Ajusta la resolución a 720×1080 para vertical o 1920×1080 para escena completa.',
      'Activa "Actualizar el navegador cuando la escena se active" para mantenerlo sincronizado.'
    ],
    tip: 'Mantén Galactik App abierta durante todo el directo para que los overlays reciban eventos en tiempo real.'
  },
  {
    id: 'alertas-croma',
    category: 'OBS y Alertas',
    title: 'Alertas con video y Croma Key GPU',
    duration: '0:50',
    level: 'Pro',
    summary: 'Reproduce clips personalizados con sonido y quita el fondo verde usando la GPU.',
    shot: 'alertas',
    video: './tutorials/alertas-croma.mp4',
    captions: './tutorials/alertas-croma-es.vtt',
    poster: './tutorials/alertas-croma-poster.jpg',
    steps: [
      'Entra al módulo Alertas y crea una regla por regalo o mínimo de monedas.',
      'Carga tu clip .mp4 o .webm y ajusta el volumen y la duración.',
      'Activa el Filtro Croma GPU en los videos que tengan pantalla verde.',
      'Pulsa Probar alerta para verificar que la cola se muestre limpia en OBS.'
    ],
    tip: 'Usa clips breves de 2 a 5 segundos para que las ráfagas de regalos no saturen la cola.'
  },
  {
    id: 'minecraft-studio',
    category: 'Juegos',
    title: 'Minecraft Studio 1.20.1 (PaperMC)',
    duration: '0:51',
    level: 'Intermedio',
    summary: 'Crea o conecta tu servidor Paper 1.20.1 y dispara efectos o jefes por cada regalo.',
    shot: 'minecraft',
    video: './tutorials/minecraft-studio.mp4',
    captions: './tutorials/minecraft-studio-es.vtt',
    poster: './tutorials/minecraft-studio-poster.jpg',
    steps: [
      'Abre Minecraft Studio y crea un servidor local Paper 1.20.1 o conecta un RCON existente.',
      'Elige una plantilla de acción o jefe y asígnala a cada regalo.',
      'Verifica cada efecto usando el botón Probar regla dentro de tu mundo.',
      'Agrega el overlay de Minecraft en OBS para mostrar rachas y eventos.'
    ],
    tip: 'Asegúrate de tener Java instalado y probar las reglas antes de iniciar tu transmisión.'
  },
  {
    id: 'roblox-duel',
    category: 'Juegos',
    title: 'Roblox Gift vs Gift (Duelo de equipos)',
    duration: '0:47',
    level: 'Básico',
    summary: 'Divide al chat en dos bandos y convierte cada regalo en puntos hacia la victoria.',
    shot: 'roblox',
    video: './tutorials/roblox-duel.mp4',
    captions: './tutorials/roblox-duel-es.vtt',
    poster: './tutorials/roblox-duel-poster.jpg',
    steps: [
      'Abre el panel Roblox y elige los regalos del Equipo A y del Equipo B.',
      'Define la meta de puntos o rondas necesarias para ganar el duelo.',
      'Copia el enlace del overlay Gift vs Gift y pégalo en OBS.',
      'Usa el reinicio de marcador o la prueba rápida para validar el conteo.'
    ],
    tip: 'Combina un regalo económico de 1 moneda por bando para mantener el ritmo constante.'
  },
  {
    id: 'celular-studio',
    category: 'Celular Studio',
    title: 'Celular Studio y Galactik Cam (Android)',
    duration: '0:52',
    level: 'Plan Pago',
    summary: 'Transmite pantalla de juego o cámara desde Android por Wi-Fi local, Hotspot o USB.',
    shot: 'celular',
    video: './tutorials/celular-studio.mp4',
    captions: './tutorials/celular-studio-es.vtt',
    poster: './tutorials/celular-studio-poster.jpg',
    steps: [
      'Inicia sesión en la sección Android (#celular) y descarga GalactikCam.apk v1.0.5 en tu teléfono.',
      'En Galactik App de PC abre Herramientas → Celular Studio y enciende el servidor local (puerto 4450).',
      'Abre Galactik Cam conectado al mismo Wi-Fi, Hotspot o cable USB y escanea el código QR.',
      'Elige transmitir pantalla de juego o cámara con audio independiente a 24 kHz.'
    ],
    tip: 'La app funciona en red local sin consumir internet e incluye auto-reconexión segura tras el primer QR.'
  }
]
export const faqs=[
 ['¿Puedo usarlo desde mi celular?','Galactik se instala en Windows 10 y 11. Desde el celular puedes probar esta demo y copiar el enlace para abrirlo después en tu PC.'],
 ['¿Funciona en una laptop de pocos recursos?','Hay un modo de bajo consumo. El rendimiento depende del equipo, del juego y del programa de transmisión. Prueba el plan Free en tu laptop antes de comprar.'],
 ['¿Necesito saber configurar un servidor?','Para Minecraft puedes crear el servidor desde Galactik o conectar el que ya tienes. El juego y Java se instalan por separado.'],
 ['¿Qué incluye el plan gratis?','Con tu cuenta tienes 2 horas diarias de directo, 6 acciones, 6 reglas de Minecraft y overlays con marca de agua. Puedes seguir en Free sin tarjeta.'],
 ['¿Cómo activo un plan o un pase?','Elige tu plan y se abrirá WhatsApp con el mensaje preparado. Confirma el precio y el método de pago con el equipo antes de pagar. La activación es manual.'],
 ['¿Dónde pido ayuda para mi primer LIVE?','Escríbenos por WhatsApp o busca a cj7_tutoriales en Discord. Cuéntanos qué juego y programa de transmisión usas.']
]
