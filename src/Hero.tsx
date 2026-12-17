import { media } from './media'
import { useState, useEffect, useRef, type CSSProperties } from 'react'
import { Check, ChevronDown, Copy, MousePointerClick, Play, Radio, Sparkles, Trophy, Zap } from 'lucide-react'
import { download, gifts, site } from './content'

export function Windows(){
 return <svg width="18" height="18" fill="currentColor" viewBox="0 0 20 20" aria-hidden><path d="M1 1h8.4v8.4H1zm9.6 0H19v8.4h-8.4zM1 10.6h8.4V19H1zm9.6 0H19V19h-8.4z"/></svg>
}
export function Download({short=false}:{short?:boolean}){
 const [state,change]=useState<'idle'|'copied'|'manual'>('idle')
 const field=useRef<HTMLInputElement>(null)
 useEffect(()=>{
  if(state==='manual')field.current?.select()
  if(state!=='copied')return
  const id=setTimeout(()=>change('idle'),3500)
  return ()=>clearTimeout(id)
 },[state])
 async function copy(){
  try{await navigator.clipboard.writeText(site);change('copied')}catch{change('manual')}
 }
 return <>
  <a data-event="windows" href={download} className="button primary computer"><Windows/>Descargar gratis</a>
  <div className="phone">
   <button type="button" className="button primary" onClick={copy} data-event="copy" aria-live="polite">{state==='copied'?<><Check/>Enlace copiado</>:<><Copy/>{short?'Copiar enlace':'Copiar enlace para PC'}</>}</button>
   {state==='manual'&&<input ref={field} readOnly aria-label="Enlace para copiar" value={site} onFocus={e=>e.currentTarget.select()}/>}
  </div>
 </>
}
function LiveDemo(){
 const [event,fire]=useState({gift:0,id:0,wins:0})
 const gift=gifts[event.gift],Icon=[Zap,Sparkles,Trophy][event.gift]
 const buttons=useRef<HTMLDivElement>(null)
 const [visible,show]=useState(false)
 useEffect(()=>{
  const observer=new IntersectionObserver(([e])=>show(e.isIntersecting))
  if(buttons.current)observer.observe(buttons.current)
  return ()=>observer.disconnect()
 },[])
 return <div className="sim" id="demo" ref={buttons} data-visible={visible}>
  <div className="ambience" aria-hidden>{Array.from({length:19},(_,i)=><i key={i} style={{left:(i*31%98)+'%',top:(i*47%96)+'%',animationDelay:-i*.72+'s'}}/>)}</div>
  {event.id>0&&<div key={event.id} className={'fx fx'+event.gift} aria-hidden>
   {event.gift===0?<svg viewBox="0 0 400 480" preserveAspectRatio="none">
     <path d="M240 0 165 78 176 80 96 175 129 171 75 248 104 240 48 311 73 307 23 385 61 352 40 466" />
     <path strokeWidth="1" d="M96 175 66 198 45 250 9 272M165 78 116 70 76 99 28 109M75 248 114 289 170 307 194 340"/>
   </svg>:event.gift===1?<div className="portal"/>:<b>+1 WIN</b>}
   {Array.from({length:24},(_,i)=><span style={{'--angle':i*15+'deg','--distance':(83+i%5*35)+'px'} as CSSProperties} key={i}/>)}
  </div>}
  <div className="callout" key={'toast'+event.id} role="status">
    <img width="52" height="52" src={media('./gifts/'+gift.file+'.webp')} alt=""/>
    <div><span><b>{gift.who}</b> envió {gift.name==='GG'?'un':'una'} {gift.name}</span>
    <strong><Icon size={15} fill="currentColor"/>{gift.effect}{event.gift===2?' · '+event.wins:''}</strong></div>
  </div>
  <div className="triggers" role="group" aria-label="Simulador de regalos">
   <span><MousePointerClick size={16}/> Simula un regalo</span>
   {gifts.map((g,i)=><button type="button" title={g.name+' · '+g.description} key={g.name} aria-label={'Simular '+g.name} aria-pressed={i===event.gift} data-event={'demo-'+i}
    onClick={()=>fire(last=>({gift:i,id:last.id+1,wins:last.wins+Number(i===2)}))}><img width="34" height="34" src={media('./gifts/'+g.file+'.webp')} alt=""/></button>)}
  </div>
 </div>
}
export function Hero({watch,version}:{watch:()=>void,version:string}){
 return <>
  <section className="hero" id="inicio" aria-labelledby="headline">
   <div className="scene"><img width="1672" height="941" fetchPriority="high" src={media('./art/orbita.webp')} alt=""/></div>
   <div className="wrap stage">
    <div className="intro">
     <div className="kicker"><Radio size={20}/> Para TikTok LIVE</div>
     <h1 id="headline">Tu chat cambia<br/><em>el juego.</em></h1>
     <p>Haz que los regalos de TikTok activen efectos en <strong>Minecraft, Roblox y GTA.</strong> Voz, alertas y overlays en una sola app para Windows.</p>
     <div className="intro-actions"><Download short/><button type="button" className="button ghost" onClick={watch} data-event="trailer"><Play fill="currentColor" size={16}/> Ver tráiler <small>0:40</small></button></div>
     <div className="compat"><span className="computer">Windows 10 y 11</span><span className="phone">Para Windows</span><i/>v{version}<i/>Sin tarjeta</div>
    </div>
    <LiveDemo/>
   </div>
   <a href="#funciones" className="scroll" aria-label="Ver funciones"><ChevronDown size={24}/></a>
  </section>
  <div className="platforms"><div className="wrap">
   <small>Compatible con</small>
   <span><svg viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden><circle cx="16" cy="16" r="14.4"/>{[0,120,240].map(r=><path key={r} transform={'rotate('+r+' 16 16)'} d="M7.4 10a8.1 8.1 0 1 0 14.1 4.8A9.2 9.2 0 0 1 7.4 10Z" fill="currentColor" stroke="none"/>)}</svg>OBS Studio</span>
   <span><svg width="22" height="27" viewBox="0 0 24 27" fill="currentColor" aria-hidden><path d="M13 1h4a6.5 6.5 0 0 0 6 6V12a10 10 0 0 1-6-2v8.2A7.9 7.9 0 1 1 9 10v4.6a3.35 3.35 0 1 0 3.8 3.4z"/></svg>TikTok LIVE Studio</span>
   <span className="mc">MINECRAFT</span><span className="rb">R<i/>BLOX</span><span className="gt">GTA <b>V</b></span>
  </div></div>
 </>
}
