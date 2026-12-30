import { ArrowUpRightIcon, DownloadSimpleIcon } from "@phosphor-icons/react";
import { perfil } from "./perfil";
import { Stack } from "./Stack";
import "./credencial.css";

export function Credencial({ contactar }: { contactar: () => void }) {
  return (
    <>
      <div className="banda">
        <img src="/objetos/logo.webp" alt="" />
        Credencial profesional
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
          <div className="ubicacion">{perfil.ubicacion} · Trabajo remoto</div>
        </div>
      </section>
      <div className="descargas">
        <strong>
          Descargar CV <small>PDF</small>
        </strong>
        {perfil.cv.map((c) => (
          <a
            key={c.lang}
            href={c.url}
            hrefLang={c.lang}
            download
            aria-label={"Descargar CV · " + c.idioma}
          >
            <DownloadSimpleIcon weight="bold" />
            {c.idioma}
          </a>
        ))}
        <button onClick={contactar}>
          Contactame <ArrowUpRightIcon weight="bold" />
        </button>
      </div>
      <p>{perfil.bio}</p>
      <p>{perfil.producto}</p>
      <p>{perfil.experiencia}</p>
      <div className="columnas">
        <section>
          <h3>Mi recorrido</h3>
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
          <h3>Mi stack</h3>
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
