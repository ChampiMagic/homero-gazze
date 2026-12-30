import { useEnglish } from "./idioma";
import type { Proyecto } from "./catalogo";
import { animate } from "motion/mini";
import React, { useLayoutEffect, useRef } from "react";
import { XIcon } from "@phosphor-icons/react";

export function Cajon({
  origen,
  guardados,
  filtro,
  filtrar,
  categorias,
  abrir,
  cerrar,
}: {
  origen: HTMLButtonElement;
  guardados: Proyecto[];
  filtro: string;
  filtrar: (f: string) => void;
  categorias: string[];
  abrir: (i: number) => void;
  cerrar: () => void;
}) {
  const en = useEnglish();
  const dialogo = useRef<HTMLDialogElement>(null);
  const cerrando = useRef(false);

  // La transición parte de la ubicación actual del cajón, incluso si lo moviste.
  function animar(salida: boolean) {
    const panel = dialogo.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    panel.getAnimations().forEach((animacion) => animacion.cancel());
    const origenRect = origen.getBoundingClientRect();
    const destino = panel.getBoundingClientRect();
    const x =
      origenRect.x + origenRect.width / 2 - destino.x - destino.width / 2;
    const y =
      origenRect.y + origenRect.height / 2 - destino.y - destino.height / 2;
    const escala = origenRect.width / destino.width;
    const plegado = {
      transform:
        "translate(" + x + "px," + y + "px) scale(" + escala + ") rotate(4deg)",
      opacity: 0,
    };
    const pasos = (a: string, b: string) => (salida ? [b, a] : [a, b]);
    return animate(
      panel,
      {
        transform: pasos(
          plegado.transform,
          "translate(0px,0px) scale(1) rotate(0deg)",
        ),
        opacity: salida ? [1, 0] : [0, 1],
      },
      {
        duration: salida ? 0.26 : 0.47,
        ease: salida ? "easeIn" : [0.16, 0.85, 0.28, 1],
      },
    );
  }

  useLayoutEffect(() => {
    const panel = dialogo.current!;
    panel.showModal();
    animar(false);
    return () => {
      panel.close();
      origen.focus({ preventScroll: true });
    };
  }, [origen]);

  function volver() {
    if (cerrando.current) return;
    cerrando.current = true;
    const fin = animar(true);
    if (fin) fin.finished.then(cerrar, cerrar);
    else cerrar();
  }

  return (
    <dialog
      className="cajon-abierto"
      aria-labelledby="titulo-cajon"
      ref={dialogo}
      onCancel={(e) => {
        e.preventDefault();
        volver();
      }}
      onClick={(e) => {
        if (e.target === dialogo.current) volver();
      }}
    >
      <section className="interior">
        <div className="cabecera-cajon">
          <div>
            <h2 id="titulo-cajon">
              {en ? "Keepsake drawer" : "Cajón de recuerdos"}
            </h2>
            <span>
              {guardados.length}{" "}
              {guardados.length === 1
                ? en
                  ? "project"
                  : "proyecto"
                : en
                  ? "projects"
                  : "proyectos"}
            </span>
          </div>
          <button
            aria-label={
              en
                ? "Close drawer and return to desk"
                : "Cerrar cajón y volver a la mesa"
            }
            onClick={volver}
          >
            <span>{en ? "Back to desk" : "Volver a la mesa"}</span>
            <XIcon weight="bold" />
          </button>
        </div>
        {categorias.length > 0 && (
          <div
            className="filtros"
            role="group"
            aria-label={en ? "Filter projects" : "Filtrar proyectos"}
          >
            {["Todos", ...categorias].map((c) => (
              <button
                key={c}
                aria-pressed={filtro === c}
                onClick={() => filtrar(c)}
              >
                {en
                  ? ((
                      { Todos: "All", Juegos: "Games", IA: "AI" } as Record<
                        string,
                        string
                      >
                    )[c] ?? c)
                  : c}
              </button>
            ))}
          </div>
        )}
        <ul className="archivo" key={filtro}>
          {guardados.map((p, i) => (
            <li
              key={p.id}
              style={{ "--i": Math.min(i, 9) } as React.CSSProperties}
            >
              <button
                onClick={() => {
                  if (!cerrando.current) abrir(i);
                }}
                aria-haspopup="dialog"
              >
                <img
                  src={"/objetos/" + p.id + ".webp"}
                  draggable={false}
                  alt=""
                />
                <strong>{p.nombre}</strong>
                <span>{p.tipo}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </dialog>
  );
}
