// La vista previa para compartir incluye las imágenes y el video dentro del propio HTML.
declare global {
 interface Window { galactikAssets?: Record<string,string> }
}
export function media(path:string){
 return typeof window==='undefined'?path:window.galactikAssets?.[path]??path
}
