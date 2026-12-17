export const DOWNLOAD_URL =
  'https://github.com/cyber-gz7/galactik-landing/releases/latest/download/Galactik.App_x64-setup.exe';
export const RELEASES_API = 'https://api.github.com/repos/cyber-gz7/galactik-landing/releases/latest';
export const WHATSAPP_URL = 'https://wa.me/@cybergz7';
export const DISCORD_USER = 'cj7_tutoriales';
export const FALLBACK_VERSION = '3.3.3';

export type Shot = {
  id: string;
  tab: string;
  title: string;
  text: string;
  img: string;
};

export const SHOTS: Shot[] = [
  {
    id: 'inicio',
    tab: 'Inicio',
    title: 'Tu centro de mando',
    text: 'Creas tu cuenta gratis, conectas tu TikTok y empiezas en 3 pasos. Todo lo demás está a un clic.',
    img: './shots/inicio.webp',
  },
  {
    id: 'roblox',
    tab: 'Roblox GvG',
    title: 'Duelo de regalos',
    text: 'Marcador de wins, tap taps y sonidos por regalo. Modos Roblox, Fútbol, Free Fire y Duelo.',
    img: './shots/roblox.webp',
  },
  {
    id: 'minecraft',
    tab: 'Minecraft',
    title: 'Tu servidor, tus reglas',
    text: 'Cada regalo dispara un efecto: rayos, jefes, kits. Mod propio, plantillas de un clic y 63 efectos listos.',
    img: './shots/minecraft.webp',
  },
  {
    id: 'acciones',
    tab: 'Acciones',
    title: 'Qué pasa en tu directo',
    text: 'Decide qué ocurre con cada regalo, comentario, seguidor o compartido. Perfiles, pantallas y atajos.',
    img: './shots/acciones.webp',
  },
  {
    id: 'voz',
    tab: 'Voz',
    title: 'El chat habla',
    text: 'Lectura del chat con voz, voces de personajes que arrancan en menos de un segundo y clonación de voz.',
    img: './shots/voz.webp',
  },
  {
    id: 'alertas',
    tab: 'Alertas',
    title: 'Alertas con croma',
    text: 'Videos y alertas con el fondo quitado cuando te regalan, sin editar nada aparte.',
    img: './shots/alertas.webp',
  },
];

export const TIMELINE = [
  { tag: 'Hace 6 meses', title: 'Cuatro apps abiertas', text: 'Directos de Minecraft con una app para la voz, otra para plugins y otra para eventos. La laptop sufría.' },
  { tag: '100 / 100', title: 'FINISH', text: 'Un contador de muertes que leía los registros del juego. Al llegar a 100 tocaban 300 sentadillas. El chat preguntó: «¿eso de dónde lo sacaste?».' },
  { tag: 'v1.0.0', title: 'Nace la app', text: '«Lo creé yo.» Desde ahí cada cosa que necesitaba en mis lives se volvió una función.' },
  { tag: 'Mod propio', title: 'De copiar a superar', text: 'Empecé con plugins comprados y terminé creando mi propio mod de Minecraft, con mejoras muy por encima.' },
  { tag: 'v2.6.9', title: 'Galactik App', text: 'Todo en una sola app de escritorio: juegos, overlays, voces, alertas y música.' },
  { tag: 'Hoy', title: 'Seguimos', text: 'Nuevas versiones cada semana, pensadas con los streamers que la usan.' },
];

export const FEATURES = [
  { icon: 'games', title: 'Juegos interactivos', text: 'Roblox GvG, Minecraft con mod propio y tarjetas para GTA, conectados a cada regalo.' },
  { icon: 'zap', title: 'Acciones por evento', text: 'Regalos, comentarios, seguidores y compartidos disparan lo que tú elijas, con perfiles y atajos.' },
  { icon: 'layers', title: 'Overlays 9:16', text: 'Tops de donadores y tap taps (directo, día, semana, mes y año), metas, racha, coin jar y más.' },
  { icon: 'mic', title: 'Voces y chat vivo', text: 'Voces locales, de personajes y clonadas. Chat flotante siempre a la vista.' },
  { icon: 'music', title: 'Música y sonidos', text: 'Canciones pedidas por el chat con «Sonando ahora», sonidos, stickers y alertas con croma.' },
  { icon: 'cpu', title: 'Ligera de verdad', text: 'Hecha en una laptop normal para laptops normales. Modo bajo recursos incluido.' },
];

export const STEPS = [
  { n: '01', title: 'Instala y conecta', text: 'Descarga la app para Windows, crea tu cuenta gratis y escribe tu usuario de TikTok.' },
  { n: '02', title: 'Arma tu directo', text: 'Elige tu juego, asigna efectos, voces y alertas a cada regalo y copia tus overlays a OBS o TikTok LIVE Studio.' },
  { n: '03', title: 'Sal en vivo', text: 'Todo desde una sola ventana. Si es tu primera vez, te ayudamos a dejarlo listo.' },
];

export const PLANS = [
  {
    name: 'FREE',
    price: 'Gratis',
    period: '',
    pitch: 'Para probar tu primer directo interactivo.',
    items: ['2 horas de directo al día', '6 acciones y 6 reglas de Minecraft', 'Tops, metas y MVP con marca de agua'],
    highlight: false,
  },
  {
    name: 'PLUS',
    price: '$9',
    period: '/mes',
    pitch: 'Para el streamer constante con su juego principal.',
    items: ['1 juego completo (Roblox o Minecraft)', 'Hasta 10 horas de directo al día', 'Todas las voces normales', 'Contadores sin marca de agua'],
    highlight: false,
  },
  {
    name: 'PRO',
    price: '$15',
    period: '/mes',
    pitch: 'Todo desbloqueado, sin límites.',
    items: ['Roblox y Minecraft completos', 'Directo sin límite de horas', 'Música pedida por el chat', 'Voces de personajes', 'Alertas con croma y videos propios'],
    highlight: true,
  },
];

export const PASSES = [
  { name: 'Pase 24 horas', price: '$1', text: 'Para un directo especial o probar todo antes de suscribirte.' },
  { name: 'Pase 7 días', price: '$5', text: 'Una semana a toda potencia para maratones y metas fuertes.' },
];

export const FAQS = [
  { q: '¿Mi laptop la aguanta mientras hago directo?', a: 'Sí. Nació justamente para reemplazar 3 o 4 programas abiertos a la vez por uno solo, y tiene modo bajo recursos.' },
  { q: '¿Sirve para OBS y para TikTok LIVE Studio?', a: 'Sí. Los overlays, alertas y tu pantalla 9:16 se agregan como fuente de navegador en cualquiera de los dos.' },
  { q: '¿Necesito saber de servidores para Minecraft?', a: 'No. La app trae el mod propio, plantillas de reglas y crea el servidor con un clic.' },
  { q: '¿Y si me trabo configurando mi primer live?', a: 'No te quedas solo. Escríbenos y entramos en llamada contigo para dejar tu setup listo.' },
  { q: '¿Tengo que pagar cada mes?', a: 'No. Puedes quedarte en FREE o activar un pase de 24 horas ($1) o de 7 días ($5) solo cuando lo necesites.' },
  { q: '¿Funciona en Mac o celular?', a: 'Por ahora es una app de escritorio para Windows 10 y 11.' },
];
