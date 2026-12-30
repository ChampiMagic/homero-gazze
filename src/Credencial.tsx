import { ArrowUpRightIcon, DownloadSimpleIcon } from "@phosphor-icons/react";
import { profile, useEnglish } from "./idioma";
import { perfil as spanish } from "./perfil";
import { Stack } from "./Stack";
import "./credencial.css";

function ProjectText({ text }: { text: string }) {
  const ids: Record<string, string> = {
    "AI News App": "ai-news",
    "Mask Detector": "mask-detector",
  };
  return (
    <p>
      {text.split(/(AI News App|Mask Detector)/).map((part, i) =>
        ids[part] ? (
          <a key={i} href={"/proyectos/" + ids[part] + "/"}>
            {part}
          </a>
        ) : (
          part
        ),
      )}
    </p>
  );
}
export function Credencial({ contactar }: { contactar: () => void }) {
  const en = useEnglish(),
    perfil = en ? profile : spanish;
  return (
    <>
      <div className="banda">
        <img src="/objetos/logo.webp" alt="" />
        {en ? "Professional ID" : "Credencial profesional"}
      </div>
      <section className="identidad">
        <img
          className="retrato"
          src="/homero-gazze.jpg"
          alt="Homero Gazze"
          width="148"
          height="158"
        />
        <div>
          <h2 id="titulo">{perfil.completo}</h2>
          <h3>{perfil.titulo}</h3>
          <div className="ubicacion">
            {perfil.ubicacion} · {en ? "Remote work" : "Trabajo remoto"}
          </div>
        </div>
      </section>
      <div className="descargas">
        <strong>
          {en ? "Download CV" : "Descargar CV"} <small>PDF</small>
        </strong>
        {perfil.cv.map((c) => (
          <a
            key={c.lang}
            href={c.url}
            hrefLang={c.lang}
            download
            aria-label={(en ? "Download CV · " : "Descargar CV · ") + c.idioma}
          >
            <DownloadSimpleIcon weight="bold" />
            {c.idioma}
          </a>
        ))}
        <button onClick={contactar}>
          {en ? "Contact me" : "Contactame"} <ArrowUpRightIcon weight="bold" />
        </button>
      </div>
      <ProjectText text={perfil.bio} />
      <ProjectText text={perfil.producto} />
      <p>{perfil.experiencia}</p>
      <div className="columnas">
        <section>
          <h3>{en ? "Experience" : "Mi recorrido"}</h3>
          <ol>
            {perfil.trayectoria.map(([fecha, lugar, rol]) => (
              <li key={lugar}>
                <b>{lugar}</b>
                <small>{fecha}</small>
                <span>{rol}</span>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h3>{en ? "Tech stack" : "Mi stack"}</h3>
          {perfil.areas.map(([area, tech]) => (
            <div className="area" key={area}>
              <b>{area}</b>
              <Stack value={tech} />
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
