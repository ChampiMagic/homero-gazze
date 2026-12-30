import React, { useState, useEffect, useRef } from 'react'
import { ArrowUpRight, ArrowRight, ArrowLeft, X, ListBullets, DotsNine, ArrowCounterClockwise, Copy, Check } from '@phosphor-icons/react'
import { proyectos, perfil, destacados } from './contenido'
import { Cajon } from './Cajon'
const guardados = proyectos.slice(destacados)
const piezas = proyectos.slice(0, destacados)
if (guardados.length) piezas.push({
  id: 'cajon', nombre: 'Abrir cajón', tipo: guardados.length + (guardados.length===1 ? ' proyecto más' : ' proyectos más'), objeto:'Más proyectos'
})

function Recuerdo({ item, indice, abrir, orden, traer, posicion, mover }) {
  const drag = useRef(null)
  const [suelto, setSuelto] = useState(false)
  const [tip, setTip] = useState(null)
  const cancelClick = useRef(false)

  function empezar(e) {
    if (!e.isPrimary || e.button !== 0) return
    const el = e.currentTarget
    cancelClick.current = false
    el.setPointerCapture(e.pointerId)
    drag.current = { x:e.clientX, y:e.clientY, id:e.pointerId, item:el.getBoundingClientRect(),
      mesa:el.parentElement.getBoundingClientRect(), origen:posicion }
  }
  function desplazar(e) {
    const d = drag.current
    if (!d) {
      if (e.pointerType === 'mouse') setTip({x:e.clientX, y:e.clientY})
      return
    }
    if (d.id !== e.pointerId) return
    const dx = e.clientX-d.x, dy = e.clientY-d.y
    if (!cancelClick.current && Math.hypot(dx,dy)<6) return
    if (!cancelClick.current) {
      cancelClick.current = true
      traer()
      setSuelto(true)
      setTip(null)
    }
    const limitar = (n,min,max)=>Math.max(min, Math.min(max,n))
    mover({
      x:d.origen.x + limitar(dx,d.mesa.left-d.item.left+4,d.mesa.right-d.item.right-4)/d.mesa.width*100,
      y:d.origen.y + limitar(dy,d.mesa.top-d.item.top,d.mesa.bottom-d.item.bottom)/d.mesa.height*100
    })
  }
  function terminar(e) {
    if (drag.current?.id !== e.pointerId) return
    drag.current = null
    setSuelto(false)
    setTip(null)
  }
  const esCajon = item.id === "cajon"
  const titulo = item.nombre+' · '+item.tipo
  return <>
    <button type="button" className={'recuerdo '+item.id+(suelto?' moviendo':'')}
      style={{'--dx':posicion.x+'%', '--dy':posicion.y+'%',zIndex:suelto?99:orden}}
      aria-haspopup="dialog" aria-label={titulo+' — '+item.objeto}
      onPointerDown={empezar} onPointerMove={desplazar} onPointerUp={terminar}
      onPointerCancel={terminar} onLostPointerCapture={terminar}
      onPointerLeave={()=>setTip(null)}
      onClick={e=>{ if (!e.detail || !cancelClick.current) {setTip(null); abrir(esCajon ? e.currentTarget : indice)} }}>
      <img src={'/objetos/'+item.id+'.webp'} draggable={false} alt=""/>
    </button>
    {tip && <span className="etiqueta" aria-hidden style={{
      left:Math.min(tip.x+26,innerWidth-12),top:tip.y+54>innerHeight?tip.y-52:tip.y+22,
      transform:tip.x>innerWidth-390?'translateX(calc(-100% - 40px))':'none'
    }}>{titulo}<ArrowUpRight weight="bold"/></span>}
  </>
}

function Mesa({ abrir, reset }) {
  const [pos, setPos] = useState({})
  const [pila,setPila] = useState([])
  useEffect(()=>{
    const reiniciar=()=>{setPos({});setPila([])}
    reiniciar()
    const mq=matchMedia('(max-width: 700px)')
    mq.addEventListener('change',reiniciar)
    return ()=>mq.removeEventListener('change',reiniciar)
  },[reset])
  return <div className="mesa" role="group" aria-label="Proyectos destacados y cajón">
    {piezas.map((p,i)=><Recuerdo key={p.id} item={p} indice={i} abrir={abrir}
      orden={2+pila.indexOf(i)} traer={()=>setPila(v=>[...v.filter(n=>n!==i),i])}
      posicion={pos[i]||{x:0,y:0}} mover={valor=>setPos(v=>({...v,[i]:valor}))}/>)}
  </div>
}

function Lista({ abrir }) {
  return <ul className="lista">
    {proyectos.map((p,i)=><li key={p.id}>
      <button onClick={()=>abrir(i)}><img src={'/objetos/'+p.id+'.webp'} alt="" />
        <strong>{p.nombre}</strong><span>{p.tipo}</span><ArrowUpRight weight="bold"/></button>
    </li>)}
  </ul>
}

function Contacto() {
  const [estado, setEstado] = useState('')
  async function copiar() {
    try { await navigator.clipboard.writeText(perfil.mail); setEstado('Correo copiado') }
    catch {setEstado('Seleccioná la dirección para copiarla')}
  }
  return <>
    <h2 id="titulo">Contacto</h2>
    <p>¿Tenés un proyecto en mente? Escribime.</p>
    <div className="mail">
      <a href={'mailto:'+perfil.mail}>{perfil.mail}<ArrowUpRight/></a>
      <button onClick={copiar} aria-label="Copiar correo">{estado==='Correo copiado'?<Check/>:<Copy/>}</button>
    </div>
    <small role="status">{estado || (perfil.mail.endsWith('@example.com') && 'Dirección de ejemplo')}</small>
  </>
}

function Detalle({ actual, cambiar, cerrar, inicio, cantidad }) {
  const ref = useRef(null)
  const p=proyectos[actual]
  const avanzar=n=>cambiar(inicio + (actual-inicio+n+cantidad)%cantidad)
  useEffect(()=>{
    const dlg=ref.current
    dlg.showModal()
    return ()=>dlg.close()
  },[])
  useEffect(()=>{ref.current.scrollTop=0},[actual])
  return <dialog ref={ref} aria-labelledby="titulo" onCancel={cerrar}
    onKeyDown={e=>{if (p && ['ArrowRight','ArrowLeft'].includes(e.key)) avanzar(e.key==='ArrowRight'?1:-1)}}
    onClick={e=>{if(e.target===ref.current) cerrar()}}>
    <article className={p?'ficha':'personal'}>
      <button className="cerrar" aria-label="Cerrar" onClick={cerrar}><X weight="bold"/></button>
      {p ? <>
        <div className="portada"><img key={actual} src={'/objetos/'+p.id+'.webp'} alt={p.objeto}/></div>
        <div className="texto" aria-live="polite">
          <small>{p.tipo}</small><h2 id="titulo">{p.nombre}</h2>
          <h3>{p.intro}</h3><p>{p.historia}</p><strong>{p.rol}</strong>
          <div className="siguiente"><button onClick={()=>avanzar(-1)} aria-label="Proyecto anterior"><ArrowLeft/></button>
          <span>{actual-inicio+1} / {cantidad}</span><button onClick={()=>avanzar(1)}>Siguiente <ArrowRight/></button></div>
        </div>
      </> : <>
        <img className="flor" src="/objetos/logo.webp" alt=""/>
        {actual==='bio'?<>
          <h2 id="titulo">Soy {perfil.nombre}</h2><p>{perfil.bio}</p><p>{perfil.mesa}</p>
          <button className="escribime" onClick={()=>cambiar('correo')}>Contacto <ArrowUpRight/></button>
        </>:<Contacto/>}
      </>}
    </article>
  </dialog>
}

export function App() {
  const [lista,setLista]=useState(false)
  const [actual,cambiar]=useState(null)
  const [reset,setReset]=useState(0)
  const [origen,setOrigen]=useState(null)
  function explorar(valor){
    if(typeof valor==='number') cambiar(valor)
    else setOrigen(valor)
  }
  return <div className="sitio">
    <header>
      <button className="marca" onClick={()=>{setLista(false);setReset(n=>n+1)}} aria-label={perfil.nombre+' — Inicio'}>
        <img src="/objetos/logo.webp" alt=""/>{perfil.nombre}
      </button>
      <nav aria-label="Principal">
        <button className="vista" onClick={()=>setLista(!lista)}>
          {lista?<DotsNine weight="bold"/>:<ListBullets weight="bold"/>}
          {lista?'Ver como mesa':'Ver como lista'}
        </button>
        <button onClick={()=>cambiar('bio')}>Sobre mí</button>
        <button onClick={()=>cambiar('correo')}>Contacto <ArrowUpRight weight="bold"/></button>
      </nav>
    </header>
    <main>
      <div className="composicion">
        <h1>Lo que guardo</h1>
        <p>{lista ? proyectos.length+' proyectos para explorar.' : guardados.length ? 'Tocá un objeto o abrí el cajón para ver más proyectos.' : 'Cada objeto es un proyecto. Tocá uno para abrirlo.'}</p>
        <div hidden={lista}><Mesa abrir={explorar} reset={reset}/></div>
        {lista&&<Lista abrir={cambiar}/>}
      </div>
    </main>
    {!lista && <footer>
      <button onClick={()=>setReset(n=>n+1)}><ArrowCounterClockwise weight="bold"/>Ordenar la mesa</button>
      <span>Arrastrá para mover</span>
    </footer>}
    {origen && <Cajon origen={origen} guardados={guardados} abrir={i=>cambiar(i+destacados)} cerrar={()=>setOrigen(null)}/>}
    {actual!==null && <Detalle inicio={origen ? destacados : 0}
      cantidad={origen ? guardados.length : lista ? proyectos.length : piezas.filter(p=>p.id!=='cajon').length} actual={actual} cambiar={cambiar} cerrar={()=>cambiar(null)}/>}
  </div>
}
