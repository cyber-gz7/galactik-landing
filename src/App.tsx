import { media } from './media'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowDownToLine, ArrowRight, ArrowUpRight, Check, Gamepad2, Layers, Maximize2, Menu, MessageCircle, Mic2, Music2, Plus, Skull, Sparkles, X, Zap } from 'lucide-react'
import { contact, download, faqs, games, nav, panels, plans, releases, steps, support, type TutorialItem } from './content'
import { Download, Hero } from './Hero'
import { AndroidPortal } from './AndroidPortal'
import { TutorialDetail, Tutorials } from './Tutorials'

function Logo(){
 return <a className="brand" href="#inicio"><img src={media('./galactk-logo.png')} width="48" height="48" alt=""/>Galactik<span>App</span></a>
}

function Nav(){
 const [open,toggle]=useState(false)
 const bar=useRef<HTMLElement>(null)
 const btn=useRef<HTMLButtonElement>(null)
 useEffect(()=>{
  const update=()=>bar.current?.classList.toggle('scrolled',window.scrollY>20)
  const close=(e:KeyboardEvent)=>{if(e.key==='Escape'&&open){toggle(false);btn.current?.focus()}}
  const away=(e:Event)=>{if(!bar.current?.contains(e.target as Node))toggle(false)}
  update()
  window.addEventListener('scroll',update,{passive:true})
  document.addEventListener('keydown',close)
  document.addEventListener('pointerdown',away)
  document.addEventListener('focusin',away)
  return ()=>{window.removeEventListener('scroll',update);document.removeEventListener('keydown',close);document.removeEventListener('pointerdown',away);document.removeEventListener('focusin',away)}
 },[open])
 return <header ref={bar} className={open?'expanded':''}>
  <div className="wrap top" onClick={e=>{if((e.target as Element).closest('a'))toggle(false)}}>
   <Logo/>
   <nav id="menu" aria-label="Principal">
    {nav.map(([text,id])=><a href={'#'+id} key={id}>{text}</a>)}
    <a className="compact" href={support} target="_blank" rel="noreferrer">Soporte por WhatsApp <ArrowUpRight size={16}/></a>
   </nav>
   <a className="top-action computer" data-event="windows-nav" href={download}><ArrowDownToLine size={17}/> Descargar</a>
   <a className="top-action phone" href="#planes">Ver planes</a>
   <button ref={btn} className="compact burger" aria-controls="menu" aria-expanded={open} aria-label={open?'Cerrar menú':'Abrir menú'} onClick={()=>toggle(!open)}>{open?<X/>:<Menu/>}</button>
  </div>
 </header>
}

function Dialog({label,children,close}:{label:string,children:ReactNode,close:()=>void}){
 const ref=useRef<HTMLDialogElement>(null)
 useEffect(()=>{
  const d=ref.current!
  d.showModal()
  document.body.style.overflow='hidden'
  return ()=>{d.close();document.body.style.overflow=''}
 },[])
 return <dialog aria-label={label} ref={ref} onCancel={close} onClick={e=>{if(e.target===ref.current)close()}}>
  <div className="dialog-inner"><button className="close" onClick={close} aria-label="Cerrar"><X/></button>{children}</div>
 </dialog>
}

type OpenView = {type:'video'} | {type:'game'|'panel',index:number} | {type:'tutorial',item:TutorialItem}
function MusicDemo(){
 const [requested,set]=useState(false)
 return <div className="screen music-preview">
   <img loading="lazy" alt="" src={media('./art/banner-sounds-pro.webp')}/>
   {requested?<div className="music-demo">
    <div aria-live="polite"><strong>Órbita · Galactik</strong><span>Pedido de Luna · Demo</span></div>
    <audio src={media('./orbita.m4a')} aria-label="Fragmento musical Órbita" controls autoPlay/>
   </div>:<button className="button ghost" onClick={()=>set(true)}><Music2/>Simular pedido musical</button>}
 </div>
}
function Features({display}:{display:(v:OpenView)=>void}){
 const [index,select]=useState(0)
 const [file,title,heading,desc]=panels[index]
 return <section id="funciones" className="wrap block">
  <div className="kicker"><Gamepad2/>Juegos interactivos</div>
  <h2>Un regalo, <em>otra partida.</em></h2>
  <div className="games">{games.map((g,i)=>
    <button key={g.title} className="game" onClick={()=>display({type:'game',index:i})}>
     <img loading="lazy" src={media('./art/'+g.art+'.webp')} alt={g.alt}/>
     <span className="circle"><ArrowUpRight/></span>
     <span className="game-copy"><strong>{g.title}</strong><span>{g.action}</span></span>
    </button>)}</div>
  <div className="showcase">
   <div>
    <div className="kicker"><Layers/>Dentro de Galactik</div>
    <h2>Todo en una <em>ventana.</em></h2>
    <div className="panel-tabs" role="group" aria-label="Explorar módulos">
     {panels.map(([id,tab],n)=>{const Icon=[Zap,Mic2,Sparkles,Layers,Music2][n];return <button key={id} aria-pressed={n===index} onClick={()=>select(n)}><Icon size={17}/>{tab}</button>})}
    </div>
    <div aria-live="polite"><h3>{heading}</h3><p>{desc}</p></div>
   </div>
   {file==='musica'?<MusicDemo/>:<button className={'screen '+(index===3?'overlay':'')} aria-label={'Ampliar captura de '+title} onClick={()=>display({type:'panel',index})}>
    <span className="screen-bar"><span>Galactik App / {title}</span><Maximize2 size={18}/></span>
    <img key={file} loading="lazy" src={media('./shots/'+file+'.webp')} alt={'Panel de '+title}/>
   </button>}
  </div>
 </section>
}

function GameDemo({index}:{index:number}){
 const [score,update]=useState([0,0])
 const game=games[index]
 function add(team:number){update(prev=>prev.map((n,i)=>i===team?n+1:n))}
 return <article>
  <h3>{game.title} · {game.cue}</h3><p>{game.detail}</p>
  <div className="demo-row">
   <button className="button ghost" onClick={()=>add(0)}>{['Simular rayo','+1 Rosa','Simular tarjeta'][index]}</button>
   {index===1&&<button className="button ghost" onClick={()=>add(1)}>+1 GG</button>}
   <output>{index===1?'Rosas '+score[0]+' : '+score[1]+' GGs':score[0]===0?'Demo':index===0?'⚡ Rayos activados ×'+score[0]:'Tarjeta '+score[0]+' · '+['Cambio de vehículo','Modo turbo','Salto'][ (score[0]-1)%3]}</output>
  </div>
  <img src={media('./shots/'+game.shot+'.webp')} alt={'Captura de '+game.shot}/>
 </article>
}

function Start(){
 return <section id="pasos" className="steps block">
  <div className="wrap">
   <h2>Tu primer LIVE <em>en tres pasos.</em></h2>
   <div className="columns">{steps.map(([name,text],n)=><article key={name}><span>0{n+1}</span><h3>{name}</h3><p>{text}</p></article>)}</div>
  </div>
 </section>
}

function Pricing(){
 const [pen,setPen]=useState(false)
 const [rate,setRate]=useState('3.50')
 const n=Number(rate.replace(',','.'))
 const valid=Number.isFinite(n)&&n>0&&n<100
 const price=(v:number)=>pen&&valid?'S/ '+(v*n).toFixed(2):'US$ '+v
 return <section id="planes" className="wrap block">
  <div className="price-header">
   <div><div className="kicker">Planes y pases</div><h2>Empieza <em>gratis.</em></h2></div>
   <div className="currency" role="group" aria-label="Moneda">
    {['USD','PEN'].map((x,i)=><button aria-pressed={pen===!!i} key={x} onClick={()=>setPen(!!i)}>{x}</button>)}
   </div>
  </div>
  {pen&&<label className="rate">Cambio referencial por dólar en soles <input aria-label="Tipo de cambio" value={rate} inputMode="decimal" onChange={e=>setRate(e.target.value)}/>{!valid&&<span role="alert">Ingresa un valor válido. Se muestran dólares.</span>}</label>}
  <div className="columns">{plans.map(p=><article key={p.name} className={'plan '+p.name}>
   <h3>{p.name}<span>{p.tag}</span></h3>
   <strong>{p.price?price(p.price):'Gratis'}{p.price>0&&<small> / mes</small>}</strong>
   <ul>{p.items.map(item=><li key={item}><Check/>{item}</li>)}</ul>
   {p.price?<a data-event={'plan-'+p.name} className={'button '+(p.name==='Pro'?'primary':'ghost')} href={contact('Quiero activar '+p.name+' por US$ '+p.price+' al mes.')} target="_blank" rel="noreferrer"><MessageCircle/>Quiero {p.name}</a>:<Download/>}
  </article>)}</div>
  <div className="passes"><p>¿Solo un directo especial? <strong>Prueba Pro por unos días.</strong></p>
  {[[1,'24 horas'],[5,'7 días']].map(([v,label])=><a data-event={'pase-'+v} key={v} href={contact('Quiero el pase Pro de '+label+' por US$ '+v+'.')} target="_blank" rel="noreferrer">{label} · {price(+v)} <ArrowUpRight size={17}/></a>)}</div>
  <small className="note">Los planes y pases de pago se activan por WhatsApp. Confirma el importe antes de pagar.</small>
 </section>
}

function Origin(){
 const [count,set]=useState(97)
 return <section className="origin wrap" id="historia">
  <div><div className="kicker">Creada en Perú por GZ7</div><h2>Todo empezó con <em>un contador.</em></h2>
  <p>“Tenía cuatro apps abiertas para hacer un directo. Programé un contador de muertes para Minecraft y, si llegaba a 100, me tocaban 300 sentadillas. El chat quería saber de dónde lo había sacado. Así nació Galactik.”</p></div>
  <div className="challenge"><Skull size={34}/><strong aria-live="polite">{count===100?'FINISH':count+' / 100'}</strong>
   <span>{count===100?'¡300 sentadillas para GZ7!':'Muertes en la partida'}</span>
   <button className="button ghost" onClick={()=>set(c=>c===100?97:c+1)}>{count===100?'Reiniciar reto':'Simular una muerte'}</button>
  </div>
 </section>
}

function App(){
 const [version,update]=useState('3.3.6')
 const [view,display]=useState<OpenView|null>(null)
 useEffect(()=>{
  if(window.galactikAssets)return
  const ctrl=new AbortController()
  fetch(releases,{signal:ctrl.signal}).then(res=>res.ok?res.json():null).then(info=>{
   if(/^v?\d+\.\d+\.\d+$/.test(info?.tag_name))update(info.tag_name.replace(/^v/,''))
  }).catch(()=>{})
  return ()=>ctrl.abort()
 },[])
 function action(target:EventTarget){
  const name=(target as HTMLElement).closest('[data-event]')?.getAttribute('data-event')
  if(name)window.dispatchEvent(new CustomEvent('galactik:action',{detail:{name}}))
 }
 return <div onClick={e=>action(e.target)}>
  <a className="skip" href="#inicio">Ir al contenido</a>
  <Nav/>
  <main>
   <Hero watch={()=>display({type:'video'})} version={version}/>
   <Features display={display}/>
   <Tutorials open={item=>display({type:'tutorial',item})}/>
   <AndroidPortal/>
   <Start/>
   <Pricing/>
   <Origin/>
   <section className="wrap block faq" id="preguntas">
    <div><h2>¿Dudas?</h2><a href={support} target="_blank" rel="noreferrer">Habla con soporte <ArrowRight size={18}/></a></div>
    <div>{faqs.map(([q,a])=><details key={q}><summary>{q}<Plus/></summary><p>{a}</p></details>)}</div>
   </section>
   <section className="final"><div className="wrap"><h2>Deja jugar <em>a tu chat.</em></h2><Download/></div></section>
  </main>
  <footer className="wrap"><Logo/><a href="#tutoriales">Tutoriales</a><a href="#celular">Android</a><a href={support} target="_blank" rel="noreferrer">WhatsApp</a><span>Discord · cj7_tutoriales</span><a href="#historia">Historia</a>
   <small>© {new Date().getFullYear()} GZ7 · Herramienta independiente, sin afiliación oficial con TikTok, Mojang, Roblox ni Rockstar Games.</small>
  </footer>
  {view&&<Dialog label={view.type==='video'?'Tráiler de Galactik':view.type==='tutorial'?view.item.title:view.type==='game'?games[view.index].title:panels[view.index][1]} close={()=>display(null)}>
    {view.type==='video'?<video controls playsInline autoPlay poster={media('./art/poster.jpg')} src={media('./galactik.mp4')} aria-label="Tráiler de Galactik App narrado en español"><track kind="captions" srcLang="es" label="Español" src={media('./galactik-es.vtt')}/></video>:view.type==='tutorial'?
     <TutorialDetail item={view.item} close={()=>display(null)}/>:view.type==='game'?
     <GameDemo index={view.index}/>:
     <img src={media('./shots/'+panels[view.index][0]+'.webp')} alt={'Captura de '+panels[view.index][1]}/>}
  </Dialog>}
 </div>
}
export default App
