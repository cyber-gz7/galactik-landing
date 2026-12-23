export const site = 'https://galactik-landing.vercel.app/'
export const download = 'https://github.com/cyber-gz7/galactik-landing/releases/latest/download/TikPrime_x64-setup.exe'
export const releases = 'https://api.github.com/repos/cyber-gz7/galactik-landing/releases/latest'
export const contact = (topic: string) => 'https://wa.me/@cybergz7?text=' + encodeURIComponent('Hola, me interesa TikPrime. ' + topic)
export const support = contact('¿Me ayudan a configurar mi directo?')

export const nav = [
  ['Cómo funciona', 'prueba'],
  ['Por dentro', 'dentro'],
  ['Celular', 'celular'],
  ['Guías', 'guias'],
  ['Planes', 'planes']
] as const

export interface Module {
  id: string
  name: string
  kicker: string
  title: string
  text: string
  accent: string
}

/** Mismos módulos, colores y arte que la pantalla de inicio de la app. */
export const modules: Module[] = [
  { id: 'live', name: 'TikPrime LIVE', kicker: 'Para TikTok LIVE en Windows', title: 'Tu directo reacciona solo.', text: 'Cada regalo, like o comentario puede mostrar un video, hablar o mover tu juego. Tú solo transmites.', accent: '#8AB4FF' },
  { id: 'alerts', name: 'Alertas', kicker: 'Videos por regalo', title: 'Una Rosa, un video.', text: 'Alguien te manda un regalo y salta un video con sonido en tu pantalla. Con PRO usas tus propios videos.', accent: '#FF8AA8' },
  { id: 'tts', name: 'Voz del chat', kicker: 'Tu chat en voz alta', title: 'Escucha sin leer.', text: 'La app lee los comentarios de tu directo. Tú eliges la voz y quién puede hablar.', accent: '#7EE8FF' },
  { id: 'music', name: 'Música', kicker: 'Pedidos con !play', title: 'Tu chat pone la música.', text: 'Escriben !play y el nombre de una canción, y suena en tu directo.', accent: '#D8B4FE' },
  { id: 'overlays', name: 'Overlays', kicker: 'Lo que ve tu público', title: 'Metas y rankings a la vista.', text: 'Muestra quién donó más, tus metas y tus redes. Copias un enlace, lo pegas en OBS y listo.', accent: '#6EE7B7' },
  { id: 'actions', name: 'Acciones', kicker: 'Reglas automáticas', title: 'Tú decides qué pasa.', text: 'Une cada regalo, like o seguidor con un sonido, un mensaje, un video o un efecto en tu juego.', accent: '#FBBF6B' },
  { id: 'extensible', name: 'Extensible', kicker: 'Un reloj que crece', title: 'Tu público alarga el directo.', text: 'Un contador en pantalla que suma tiempo cuando llegan regalos, seguidores o taps.', accent: '#F9D06B' },
  { id: 'roblox', name: 'Roblox', kicker: 'Duelo de regalos', title: 'Rosas contra GGs.', text: 'Tu público se divide en dos equipos y cada regalo suma puntos al suyo.', accent: '#9DB8FF' },
  { id: 'minecraft', name: 'Minecraft', kicker: 'Regalos que cambian tu mundo', title: 'Te mandan TNT de verdad.', text: 'Cada regalo hace aparecer monstruos, cofres o TNT en tu partida.', accent: '#B5E36A' },
  { id: 'gta', name: 'GTA', kicker: 'Tarjetas en pantalla', title: 'Que sepan qué enviar.', text: 'Muestra sobre tu juego qué hace cada regalo, para que tu público elija.', accent: '#F9A8D4' },
  { id: 'batallas', name: 'Batallas', kicker: 'Cuando te enfrentas a otro creador', title: 'Tu batalla se ve en grande.', text: 'Una barra más clara que la de TikTok, con animaciones para guantes, niebla y victoria.', accent: '#FF8FA3' },
  { id: 'celular', name: 'Celular', kicker: 'Tu Android como cámara', title: 'Tu celular, en tu directo.', text: 'Lleva la cámara o el juego de tu Android a la PC por Wi-Fi o con cable.', accent: '#7DD3FC' }
]

export interface Gift { name: string; file: string; who: string; the: string; one: string }
export const gifts: Gift[] = [
  { name: 'Rosa', file: 'rose-1-coins', who: 'Luna', the: 'la', one: 'una' },
  { name: 'GG', file: 'gg-1-coins', who: 'Dani', the: 'el', one: 'un' },
  { name: 'Galaxia', file: 'galaxy-1000-coins', who: 'Alex', the: 'la', one: 'una' }
]

export const reactions = [
  { id: 'video', label: 'salga un video', art: 'alerts', accent: '#FF8AA8', line: (g: Gift) => `¡Gracias por ${g.the} ${g.name}, ${g.who}!`, note: 'Se crea en Alertas' },
  { id: 'voz', label: 'la app lo diga en voz alta', art: 'tts', accent: '#7EE8FF', line: (g: Gift) => `«${g.who} envió ${g.one} ${g.name}»`, note: 'Se crea en Voz del chat' },
  { id: 'minecraft', label: 'caiga TNT en Minecraft', art: 'minecraft', accent: '#B5E36A', line: (g: Gift) => `${g.who} te lanzó TNT`, note: 'Se crea en Minecraft Studio' },
  { id: 'tiempo', label: 'el directo dure más', art: 'extensible', accent: '#F9D06B', line: (g: Gift) => `+30 segundos por ${g.who}`, note: 'Se crea en Directo extensible' }
]

export const shots = [
  { id: 'inicio', tab: 'Inicio', title: 'Todo parte de una pantalla', text: 'Eliges una herramienta y ves en una frase para qué sirve. Desde ahí la abres o copias su enlace.' },
  { id: 'acciones', tab: 'Acciones', title: 'Reglas que se leen como una frase', text: 'Creas lo que pasa, eliges qué regalo lo activa y lo pruebas sin salir en vivo.' },
  { id: 'voz', tab: 'Voz', title: 'Elige la voz y quién habla', text: 'Pruebas la voz que elijas y decides a quién lee: a todos, a tus seguidores o solo a quien dona.' },
  { id: 'minecraft', tab: 'Minecraft', title: 'De regalo a efecto en tu mundo', text: 'Puedes crear el servidor desde la app o conectar el que ya tienes.' },
  { id: 'roblox', tab: 'Roblox', title: 'El marcador se lleva solo', text: 'Eliges los regalos de cada equipo y la meta. La app cuenta y muestra quién gana.' },
  { id: 'overlays', tab: 'Overlays', title: 'Copias un enlace y aparece', text: 'Cada diseño tiene su enlace para OBS o TikTok LIVE Studio y se cambia desde la app.' }
]

export const steps = [
  ['Conecta tu usuario', 'Instala TikPrime y escribe tu @ de TikTok. Nunca te pedimos la contraseña de TikTok.'],
  ['Elige una reacción', 'Une un regalo con lo que quieres que pase y pulsa «Probar» para verlo antes.'],
  ['Pega el enlace', 'Agrégalo en OBS o TikTok LIVE Studio como fuente de navegador y sal en vivo.']
]

export const guides = [
  { title: 'Mi primer directo', steps: ['Descarga TikPrime e instálalo en Windows 10 u 11.', 'Crea tu cuenta gratis o entra como invitado.', 'Escribe tu @ de TikTok, sin contraseña.', 'Abre Alertas, crea una para la Rosa y pulsa «Probar».'], tip: 'Con cuenta gratis no hay límite de horas. Como invitado tienes 1 hora al día.' },
  { title: 'Ponerlo en OBS o LIVE Studio', steps: ['En la herramienta que quieras, pulsa «Copiar enlace».', 'En OBS o LIVE Studio agrega una fuente de navegador y pega el enlace.', 'Usa el tamaño que la app te muestra junto al enlace.'], tip: 'Deja TikPrime abierta durante todo el directo: es la que recibe los regalos.' },
  { title: 'Alertas con tu propio video', steps: ['Entra a Alertas y elige el regalo.', 'Sube tu video y ajusta el volumen.', 'Si tiene fondo verde, enciende el croma.', 'Pulsa «Probar» para verlo en OBS.'], tip: 'Los videos propios y el croma son del plan PRO. Los clips de 2 a 5 segundos funcionan mejor.' },
  { title: 'Minecraft con regalos', steps: ['Abre Minecraft Studio y crea un servidor o conecta el tuyo.', 'Elige un efecto y el regalo que lo activa.', 'Entra a tu mundo y pulsa «Probar».'], tip: 'Minecraft y Java se instalan aparte.' },
  { title: 'Duelo de Roblox', steps: ['Elige los regalos del equipo A y del equipo B.', 'Pon la meta para ganar.', 'Copia el enlace del marcador y pégalo en OBS.'], tip: 'Con regalos de 1 moneda en cada equipo participa más gente.' },
  { title: 'Usar mi Android como cámara', steps: ['En la PC abre Celular Studio y pulsa «Iniciar receptor».', 'En tu Android instala TikPrimeCel y escanea el código.', 'Elige en la PC la calidad. El celular la recibe solo.', 'Copia el enlace y pégalo en OBS.'], tip: 'El celular y la PC deben estar en la misma red Wi-Fi, o unidos por cable USB. No gasta internet.' }
]

export const plans = [
  { id: 'Free', month: 0, year: 0, tag: 'Para empezar y probar', items: ['Sin límite de horas con cuenta gratis', '6 acciones y 6 reglas de Minecraft', '2 voces para leer el chat', 'Overlays básicos con marca de agua'] },
  { id: 'Plus', month: 9, year: 89, tag: 'Un juego completo', items: ['Roblox o Minecraft completo, tú eliges', 'Todos los overlays sin marca de agua', 'Todas las voces normales', 'TikPrimeCel: tu Android como cámara'] },
  { id: 'Pro', month: 15, year: 144, tag: 'Todo desbloqueado', items: ['Roblox y Minecraft completos', 'Alertas con tus propios videos y croma', 'Música por chat y voces de personajes', 'Plugins y mods PRO de Minecraft', 'TikPrimeCel: tu Android como cámara', '5 pases PRO de 24 h al mes para regalar'] }
]

export const faqs = [
  ['Ya usaba Galactik App. ¿Qué cambia?', 'El nombre, el diseño y varias mejoras. Tu cuenta, tu plan, tus reglas y los enlaces que pegaste en OBS siguen siendo los mismos. Abre Galactik App y acepta la actualización, o instala TikPrime encima.'],
  ['¿Necesita mi contraseña de TikTok?', 'No. Solo escribes tu @ y la app lee lo que pasa en tu directo mientras transmites. Es una herramienta independiente, sin relación oficial con TikTok.'],
  ['¿Funciona en una laptop sencilla?', 'Tiene un modo de bajo consumo. El resultado depende de tu equipo, del juego y del programa de transmisión. Prueba gratis antes de pagar.'],
  ['¿Funciona en Mac o en el celular?', 'TikPrime es para Windows 10 y 11. TikPrimeCel es la app de Android que manda la cámara o la pantalla a tu PC.'],
  ['¿Cómo pago?', 'Eliges el plan y se abre WhatsApp con el mensaje listo. Confirmas el precio y el método con nosotros antes de pagar. La activación es manual.'],
  ['Windows me avisa que no conoce la app', 'Pasa con programas nuevos. Descárgala solo desde esta página, pulsa «Más información» y luego «Ejecutar de todas formas».']
]
