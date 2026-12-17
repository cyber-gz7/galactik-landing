export const site = 'https://galactik-landing.vercel.app/'
export const download = 'https://github.com/cyber-gz7/galactik-landing/releases/latest/download/Galactik.App_x64-setup.exe'
export const releases = 'https://api.github.com/repos/cyber-gz7/galactik-landing/releases/latest'
export const contact = (topic: string) => 'https://wa.me/@cybergz7?text=' + encodeURIComponent('Hola, me interesa Galactik App. ' + topic)
export const support = contact('¿Me ayudan a configurar mi directo?')
export const nav = [['Funciones','funciones'],['Cómo funciona','pasos'],['Planes','planes'],['Preguntas','preguntas']]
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
 {name:'Plus',price:9,tag:'Para tu juego principal',items:['Hasta 10 horas al día','Roblox o Minecraft completo','Todas las voces estándar','Overlays sin marca de agua']},
 {name:'Pro',price:15,tag:'Para combinar juegos y formatos',items:['Sin límite de horas','Roblox y Minecraft completos','Hasta 30 reglas activas en Minecraft','Música del chat y voces de personaje','Videos propios y alertas con croma']}
]
export const faqs=[
 ['¿Puedo usarlo desde mi celular?','Galactik se instala en Windows 10 y 11. Desde el celular puedes probar esta demo y copiar el enlace para abrirlo después en tu PC.'],
 ['¿Funciona en una laptop de pocos recursos?','Hay un modo de bajo consumo. El rendimiento depende del equipo, del juego y del programa de transmisión. Prueba el plan Free en tu laptop antes de comprar.'],
 ['¿Necesito saber configurar un servidor?','Para Minecraft puedes crear el servidor desde Galactik o conectar el que ya tienes. El juego y Java se instalan por separado.'],
 ['¿Qué incluye el plan gratis?','Con tu cuenta tienes 2 horas diarias de directo, 6 acciones, 6 reglas de Minecraft y overlays con marca de agua. Puedes seguir en Free sin tarjeta.'],
 ['¿Cómo activo un plan o un pase?','Elige tu plan y se abrirá WhatsApp con el mensaje preparado. Confirma el precio y el método de pago con el equipo antes de pagar. La activación es manual.'],
 ['¿Dónde pido ayuda para mi primer LIVE?','Escríbenos por WhatsApp o busca a cj7_tutoriales en Discord. Cuéntanos qué juego y programa de transmisión usas.']
]
