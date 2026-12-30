import { Credencial } from "./Credencial";
import { Stack } from "./Stack";
import React, { useState, useEffect, useRef } from "react";
import {
  ArrowUpRightIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
  XIcon,
  ListBulletsIcon,
  DotsNineIcon,
  ArrowCounterClockwiseIcon,
  ImagesIcon,
  BrowserIcon,
  CopyIcon,
  CheckIcon,
  LinkedinLogoIcon,
  GithubLogoIcon,
  BriefcaseIcon,
} from "@phosphor-icons/react";
import { useEnglish, profile, translation } from "./idioma";
import { perfil as spanish, destacados } from "./perfil";
import type { Proyecto } from "./catalogo";
import { accion } from "./visor";
import { Demo } from "./Demo";
import { Cajon } from "./Cajon";
type Pieza = Pick<Proyecto, "id" | "nombre" | "tipo" | "objeto">;
type Punto = { x: number; y: number };
type Seleccion = number | "bio" | "correo";
type Abrir = (valor: number | HTMLButtonElement) => void;
type Datos = { proyectos: Proyecto[] };
function piezasMesa(proyectos: Proyecto[], en: boolean) {
  const guardados = proyectos.slice(destacados);
  const piezas: Pieza[] = proyectos.slice(0, destacados);
  if (guardados.length)
    piezas.push({
      id: "cajon",
      nombre: en ? "Open drawer" : "Abrir cajón",
      tipo:
        guardados.length +
        (guardados.length === 1
          ? en
            ? " more project"
            : " proyecto más"
          : en
            ? " more projects"
            : " proyectos más"),
      objeto: en ? "More projects" : "Más proyectos",
    });

  return piezas;
}

function Recuerdo({
  item,
  indice,
  abrir,
  orden,
  traer,
  posicion,
  mover,
}: {
  item: Pieza;
  indice: number;
  abrir: Abrir;
  orden: number;
  traer: () => void;
  posicion: Punto;
  mover: (valor: Punto) => void;
}) {
  const drag = useRef<
    (Punto & { id: number; item: DOMRect; mesa: DOMRect; origen: Punto }) | null
  >(null);
  const [suelto, setSuelto] = useState(false);
  const [tip, setTip] = useState<Punto | null>(null);
  const cancelClick = useRef(false);

  function empezar(e: React.PointerEvent<HTMLButtonElement>) {
    if (!e.isPrimary || e.button !== 0) return;
    const el = e.currentTarget;
    cancelClick.current = false;
    el.setPointerCapture(e.pointerId);
    drag.current = {
      x: e.clientX,
      y: e.clientY,
      id: e.pointerId,
      item: el.getBoundingClientRect(),
      mesa: el.parentElement!.getBoundingClientRect(),
      origen: posicion,
    };
  }
  function desplazar(e: React.PointerEvent<HTMLButtonElement>) {
    const d = drag.current;
    if (!d) {
      if (e.pointerType === "mouse") setTip({ x: e.clientX, y: e.clientY });
      return;
    }
    if (d.id !== e.pointerId) return;
    const dx = e.clientX - d.x,
      dy = e.clientY - d.y;
    if (!cancelClick.current && Math.hypot(dx, dy) < 6) return;
    if (!cancelClick.current) {
      cancelClick.current = true;
      traer();
      setSuelto(true);
      setTip(null);
    }
    const limitar = (n: number, min: number, max: number) =>
      Math.max(min, Math.min(max, n));
    mover({
      x:
        d.origen.x +
        (limitar(
          dx,
          d.mesa.left - d.item.left + 4,
          d.mesa.right - d.item.right - 4,
        ) /
          d.mesa.width) *
          100,
      y:
        d.origen.y +
        (limitar(dy, d.mesa.top - d.item.top, d.mesa.bottom - d.item.bottom) /
          d.mesa.height) *
          100,
    });
  }
  function terminar(e: React.PointerEvent<HTMLButtonElement>) {
    if (drag.current?.id !== e.pointerId) return;
    drag.current = null;
    setSuelto(false);
    setTip(null);
  }
  const esCajon = item.id === "cajon";
  const titulo = item.nombre + " · " + item.tipo;
  return (
    <>
      <button
        type="button"
        className={"recuerdo " + item.id + (suelto ? " moviendo" : "")}
        style={
          {
            "--dx": posicion.x + "%",
            "--dy": posicion.y + "%",
            zIndex: suelto ? 99 : orden,
          } as React.CSSProperties
        }
        aria-haspopup="dialog"
        aria-label={titulo + " — " + item.objeto}
        onPointerDown={empezar}
        onPointerMove={desplazar}
        onPointerUp={terminar}
        onPointerCancel={terminar}
        onLostPointerCapture={terminar}
        onPointerLeave={() => setTip(null)}
        onClick={(e) => {
          if (!e.detail || !cancelClick.current) {
            setTip(null);
            abrir(esCajon ? e.currentTarget : indice);
          }
        }}
      >
        <span className="pieza-mesa">
          <img src={"/objetos/" + item.id + ".webp"} draggable={false} alt="" />
          {esCajon && (
            <span className="drawer-label" aria-hidden="true">
              More projects
            </span>
          )}
        </span>
      </button>
      {tip && (
        <span
          className="etiqueta"
          aria-hidden
          style={{
            left: Math.min(tip.x + 26, innerWidth - 12),
            top: tip.y + 54 > innerHeight ? tip.y - 52 : tip.y + 22,
            transform:
              tip.x > innerWidth - 390
                ? "translateX(calc(-100% - 40px))"
                : "none",
          }}
        >
          {titulo}
          <ArrowUpRightIcon weight="bold" />
        </span>
      )}
    </>
  );
}

function Mesa({
  abrir,
  reset,
  piezas,
}: {
  abrir: Abrir;
  reset: number;
  piezas: Pieza[];
}) {
  const en = useEnglish();
  const [pos, setPos] = useState<Record<number, Punto>>({});
  const [pila, setPila] = useState<number[]>([]);
  useEffect(() => {
    const reiniciar = () => {
      setPos({});
      setPila([]);
    };
    reiniciar();
    const mq = matchMedia("(max-width: 700px)");
    mq.addEventListener("change", reiniciar);
    return () => mq.removeEventListener("change", reiniciar);
  }, [reset]);
  return (
    <div
      className="mesa"
      role="group"
      aria-label={
        en ? "Featured projects and drawer" : "Proyectos destacados y cajón"
      }
    >
      {piezas.map((p, i) => (
        <Recuerdo
          key={p.id}
          item={p}
          indice={i}
          abrir={abrir}
          orden={2 + pila.indexOf(i)}
          traer={() => setPila((v) => [...v.filter((n) => n !== i), i])}
          posicion={pos[i] || { x: 0, y: 0 }}
          mover={(valor) => setPos((v) => ({ ...v, [i]: valor }))}
        />
      ))}
    </div>
  );
}

function Lista({ abrir, proyectos }: Datos & { abrir: (i: number) => void }) {
  return (
    <ul className="lista">
      {proyectos.map((p, i) => (
        <li key={p.id}>
          <button onClick={() => abrir(i)}>
            <img src={"/objetos/" + p.id + ".webp"} alt="" />
            <strong>{p.nombre}</strong>
            <span>{p.tipo}</span>
            <ArrowUpRightIcon weight="bold" />
          </button>
        </li>
      ))}
    </ul>
  );
}

const iconos = [LinkedinLogoIcon, GithubLogoIcon, BriefcaseIcon];
function Contacto() {
  const en = useEnglish(),
    perfil = en ? profile : spanish;
  const [estado, setEstado] = useState("");
  async function copiar() {
    try {
      await navigator.clipboard.writeText(perfil.mail);
      setEstado(en ? "Email copied" : "Correo copiado");
    } catch {
      setEstado(
        en
          ? "Select the address to copy it"
          : "Seleccioná la dirección para copiarla",
      );
    }
  }
  return (
    <>
      <h2 id="titulo">{en ? "Get in touch" : "Hablemos"}</h2>
      <h3>
        {perfil.completo} · {perfil.ubicacion}
      </h3>
      <p>{perfil.busqueda}</p>
      <div className="mail">
        <a href={"mailto:" + perfil.mail}>
          {perfil.mail}
          <ArrowUpRightIcon />
        </a>
        <button
          onClick={copiar}
          aria-label={en ? "Copy email" : "Copiar correo"}
        >
          {estado === (en ? "Email copied" : "Correo copiado") ? (
            <CheckIcon />
          ) : (
            <CopyIcon />
          )}
        </button>
      </div>
      <small role="status">{estado}</small>
      <ul className="redes">
        {perfil.redes.map(({ nombre, url, detalle }, i) => {
          const Icon = iconos[i];
          return (
            <li key={nombre}>
              <a href={url} target="_blank" rel="noopener noreferrer">
                <Icon weight="fill" />
                <span>
                  {nombre}
                  <small>{detalle}</small>
                </span>
                <ArrowUpRightIcon />
              </a>
            </li>
          );
        })}
      </ul>
    </>
  );
}

function Detalle({
  actual,
  cambiar,
  cerrar,
  inicio,
  cantidad,
  proyectos,
}: Datos & {
  actual: Seleccion;
  cambiar: (v: Seleccion) => void;
  cerrar: () => void;
  inicio: number;
  cantidad: number;
}) {
  const en = useEnglish();
  const ref = useRef<HTMLDialogElement>(null);
  const p = typeof actual === "number" ? proyectos[actual] : undefined;
  const [demo, setDemo] = useState(false);
  const volver = React.useCallback(() => setDemo(false), []);
  useEffect(() => {
    if (!demo) return;
    const anterior = history.state;
    history.pushState({ ...anterior, demo: true }, "");
    window.addEventListener("popstate", volver);
    return () => {
      window.removeEventListener("popstate", volver);
      if (history.state?.demo) history.back();
    };
  }, [demo, volver]);
  const indice = Number(actual);
  const avanzar = (n: number) =>
    cambiar(inicio + ((indice - inicio + n + cantidad) % cantidad));
  useEffect(() => {
    const dlg = ref.current!;
    dlg.showModal();
    const ticket = p && document.querySelector(".mesa ." + CSS.escape(p.id));
    if (
      ticket &&
      dlg.querySelector(".con-demo") &&
      ticket.getClientRects().length &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const start = ticket.getBoundingClientRect();
      const end = dlg.getBoundingClientRect();
      const x = start.left + start.width / 2 - end.left - end.width / 2;
      const y = start.top + start.height / 2 - end.top - end.height / 2;
      dlg.animate(
        [
          {
            transform: `translate(${x}px,${y}px) scale(${start.width / end.width})`,
            opacity: 0.1,
          },
          { transform: "none", opacity: 1 },
        ],
        { duration: 370, easing: "cubic-bezier(.18,.83,.27,1)" },
      );
    }
    return () => dlg.close();
  }, []);
  useEffect(() => {
    ref.current!.scrollTop = 0;
  }, [actual]);
  return (
    <dialog
      ref={ref}
      aria-labelledby="titulo"
      onCancel={cerrar}
      onKeyDown={(e) => {
        if (!demo && p && ["ArrowRight", "ArrowLeft"].includes(e.key))
          avanzar(e.key === "ArrowRight" ? 1 : -1);
      }}
      onClick={(e) => {
        if (e.target === ref.current) cerrar();
      }}
    >
      <article
        data-project={p?.id}
        className={
          p ? "ficha con-demo" : actual === "bio" ? "credencial" : "personal"
        }
      >
        <button
          className="cerrar"
          aria-label={en ? "Close" : "Cerrar"}
          onClick={cerrar}
        >
          <XIcon weight="bold" />
        </button>
        {p ? (
          <>
            <div className="portada">
              <img
                key={actual}
                src={"/objetos/" + p.id + ".webp"}
                alt={p.objeto}
              />
            </div>
            <div className="texto" aria-live="polite">
              <small>
                {p.tipo}
                {p.ejemplo && " · Ejemplo"}
              </small>
              <h2 id="titulo">{p.nombre}</h2>
              <h3>{p.intro}</h3>
              <p>{p.historia}</p>
              <strong>{p.rol}</strong>
              {p.stack && <Stack value={p.stack} />}
              <div className="acciones">
                {p.visor && (
                  <button className="probar" onClick={() => setDemo(true)}>
                    {p.visor.formato === "web" ? (
                      <BrowserIcon />
                    ) : (
                      <ImagesIcon />
                    )}
                    {accion(p.visor, en)}
                  </button>
                )}
                <a className={p.visor ? "enlace" : "probar"} href={p.url}>
                  {en ? "View project details" : "Ver ficha completa"}{" "}
                  <ArrowUpRightIcon />
                </a>
              </div>
              <div className="siguiente">
                <button
                  onClick={() => avanzar(-1)}
                  aria-label={en ? "Previous project" : "Proyecto anterior"}
                >
                  <ArrowLeftIcon />
                </button>
                <span>
                  {indice - inicio + 1} / {cantidad}
                </span>
                <button onClick={() => avanzar(1)}>
                  {en ? "Next" : "Siguiente"} <ArrowRightIcon />
                </button>
              </div>
            </div>
          </>
        ) : actual === "bio" ? (
          <Credencial contactar={() => cambiar("correo")} />
        ) : (
          <>
            <img className="flor" src="/objetos/logo.webp" alt="" />
            <Contacto />
          </>
        )}
      </article>
      {demo && p?.visor && (
        <Demo nombre={p.nombre} url={"/demos/" + p.id + "/"} volver={volver} />
      )}
    </dialog>
  );
}

export function App({ proyectos: originales }: Datos) {
  const en = useEnglish(),
    perfil = en ? profile : spanish;
  const proyectos = React.useMemo(
    () =>
      en ? originales.map((p) => ({ ...p, ...translation(p.id) })) : originales,
    [en, originales],
  );
  const guardados = proyectos.slice(destacados);
  const [filtro, filtrar] = useState("Todos");
  const visibles = guardados.filter(
    (p) => filtro === "Todos" || p.categoria === filtro,
  );
  const piezas = piezasMesa(proyectos, en);
  const [lista, setLista] = useState(false);
  const [actual, cambiar] = useState<Seleccion | null>(null);
  const [reset, setReset] = useState(0);
  const [origen, setOrigen] = useState<HTMLButtonElement | null>(null);
  function explorar(valor: number | HTMLButtonElement) {
    if (typeof valor === "number") cambiar(valor);
    else setOrigen(valor);
  }
  return (
    <div className="sitio">
      <header>
        <button
          className="marca"
          onClick={() => {
            setLista(false);
            setReset((n) => n + 1);
          }}
          aria-label={perfil.nombre + (en ? " — Home" : " — Inicio")}
        >
          <img src="/objetos/logo.webp" alt="" />
          {perfil.nombre}
        </button>
        <nav aria-label={en ? "Main" : "Principal"}>
          <a
            href="/proyectos/"
            className="vista"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey) {
                e.preventDefault();
                setLista(!lista);
              }
            }}
          >
            {lista ? (
              <DotsNineIcon weight="bold" />
            ) : (
              <ListBulletsIcon weight="bold" />
            )}
            {lista
              ? en
                ? "Desk view"
                : "Ver como mesa"
              : en
                ? "List view"
                : "Ver como lista"}
          </a>
          <button onClick={() => cambiar("bio")}>
            {en ? "About me" : "Sobre mí"}
          </button>
          <button onClick={() => cambiar("correo")}>
            {en ? "Contact" : "Contacto"} <ArrowUpRightIcon weight="bold" />
          </button>
        </nav>
      </header>
      <main>
        <div className="composicion">
          <h1>{en ? "What I Keep" : "Lo que guardo"}</h1>
          <p>
            {lista
              ? proyectos.length +
                (en ? " projects to explore." : " proyectos para explorar.")
              : guardados.length
                ? en
                  ? "Pick an object or open the drawer to explore more projects."
                  : "Tocá un objeto o abrí el cajón para ver más proyectos."
                : en
                  ? "Each object is a project. Select one to open it."
                  : "Cada objeto es un proyecto. Tocá uno para abrirlo."}
          </p>
          <div hidden={lista}>
            <Mesa piezas={piezas} abrir={explorar} reset={reset} />
          </div>
          {lista && <Lista proyectos={proyectos} abrir={cambiar} />}
        </div>
      </main>
      {!lista && (
        <footer>
          <button onClick={() => setReset((n) => n + 1)}>
            <ArrowCounterClockwiseIcon weight="bold" />
            {en ? "Reset desk" : "Ordenar la mesa"}
          </button>
          <span>{en ? "Drag to move" : "Arrastrá para mover"}</span>
        </footer>
      )}
      {origen && (
        <Cajon
          origen={origen}
          guardados={visibles}
          filtro={filtro}
          filtrar={filtrar}
          categorias={Array.from(
            new Set(
              guardados.flatMap((p) => (p.categoria ? [p.categoria] : [])),
            ),
          )}
          abrir={cambiar}
          cerrar={() => setOrigen(null)}
        />
      )}
      {actual !== null && (
        <Detalle
          proyectos={origen ? visibles : proyectos}
          inicio={0}
          cantidad={
            origen
              ? visibles.length
              : lista
                ? proyectos.length
                : piezas.filter((p) => p.id !== "cajon").length
          }
          actual={actual}
          cambiar={cambiar}
          cerrar={() => cambiar(null)}
        />
      )}
    </div>
  );
}
