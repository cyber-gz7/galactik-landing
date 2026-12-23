import { build } from 'vite'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { readFile,writeFile,readdir } from 'node:fs/promises'

await build({build:{ssr:'src/App.tsx',outDir:'.ssr',copyPublicDir:false}})
const {default:App} = await import('../.ssr/App.js')
let html=await readFile('dist/index.html','utf8')
const marker='<div id="root"></div>'
if(!html.includes('<div id="root">')) throw Error('Falta raíz de React')
const content=renderToString(createElement(App))
html=html.replace(marker,()=>'<div id="root">'+content+'</div>')
await writeFile('dist/index.html',html)
// Copia independiente que también funciona abierta con doble clic en Windows.
if(process.argv.includes('--portable')){
 const script=html.match(/<script type="module"[^>]+src="(.+?\.js)"><\/script>/)
 const link=html.match(/<link rel="stylesheet"[^>]+href="(.+?\.css)">/)
 const js=await readFile('dist/'+script[1],'utf8')
 let css=await readFile('dist/'+link[1],'utf8')
 const types={svg:'image/svg+xml',webp:'image/webp',png:'image/png',jpg:'image/jpeg',woff2:'font/woff2',mp4:'video/mp4',vtt:'text/vtt',m4a:'audio/mp4'}
 const assets={}
 for(const name of await readdir('public',{recursive:true})){
  const type=types[name.split('.').at(-1)]
  if(!type)continue
  const file=name.replaceAll('\\','/')
  const data='data:'+type+';base64,'+(await readFile('public/'+file)).toString('base64')
  assets['./'+file]=data
  css=css.replaceAll('../'+file,data)
 }
 const preview=html.replace(/<link rel="preload"[^>]*>/g,'').replace('./marca.svg',assets['./marca.svg'])
  .replace(/<div id="root">[\s\S]*<\/div>/,marker)
  .replace(link[0],()=>'<style>'+css+'</style>')
  .replace(script[0],'').replace('</body>',()=>'<script>window.galactikAssets='+JSON.stringify(assets)+'</script><script type="module">'+js.replace(/<\/script/gi,'<\\/script')+'</script></body>')
 await writeFile('TikPrime.html',preview)
}
