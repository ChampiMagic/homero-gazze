import { useState, useEffect, useRef } from "react";
import {
  ArrowLeftIcon,
  CheckIcon,
  CaretRightIcon,
  ArrowsOutSimpleIcon,
  ArrowsInSimpleIcon,
  ArrowCounterClockwiseIcon,
  NotePencilIcon,
  CellSignalFullIcon,
  WifiHighIcon,
  BatteryFullIcon,
  VideoCameraIcon,
  PlayIcon,
  PauseIcon,
  GraduationCapIcon,
  FlagPennantIcon,
  CalendarDotsIcon,
  DeviceMobileIcon,
  PhoneIcon,
  ChatCircleIcon,
  CloudArrowUpIcon,
  CheckCircleIcon,
  ShieldChevronIcon,
  ArrowRightIcon,
  BookOpenIcon,
  ClockIcon,
  RecordIcon,
  QrCodeIcon,
} from "@phosphor-icons/react";
import { Stack } from "../Stack";
import type { Proyecto } from "../catalogo";
type Steps = { mark: (i: number) => void };
import { drawerSpecs } from "./Drawer";
const specs = {
  ...drawerSpecs,
  bloomaut: {
    App: Bloomaut,
    text: "De una clase a tu primera toma. Prepará un guion y ensayalo a tu ritmo con el teleprompter.",
    tasks: ["Abrí una clase", "Armá tu guion", "Probá la lectura"],
  },
  maular: {
    App: Maular,
    text: "Prepará tu postulación a una mentoría y revisá tu video de presentación antes de enviarlo.",
    tasks: ["Completá tu perfil", "Simulá una toma", "Enviá la postulación"],
  },
  scrumit: {
    App: Scrumit,
    text: "Seguí la temporada de tu club de rugby. Mirá cuándo juega, cómo salió y dónde está en la tabla.",
    tasks: ["Abrí el partido", "Mirá el calendario", "Consultá la tabla"],
  },
  agents: {
    App: Agents,
    text: "Vinculá un teléfono de prueba y seguí cómo se sincronizan las llamadas y los mensajes con el panel.",
    tasks: ["Vinculá el equipo", "Simulá un evento", "Sincronizá el panel"],
  },
};
export default function Simulator({ project }: { project: Proyecto }) {
  const { id, nombre, rol, stack } = project;
  const { App, text, tasks } = specs[id as keyof typeof specs];
  const memory = drawerSpecs[id as keyof typeof drawerSpecs];
  const Icon = memory?.Icon;
  const browser =
    project.categoria === "Web" || ["ai-news", "uniswap"].includes(id);
  const [done, setDone] = useState<number[]>([]);
  const [guide, setGuide] = useState(false),
    [wide, setWide] = useState(false),
    [version, restart] = useState(0);
  const [embedded, setEmbedded] = useState(false);
  const [android, platform] = useState(id === "agents" || id === "bloomaut");
  const back = () => window.parent.postMessage("demo:volver", "*");
  useEffect(() => {
    setEmbedded(window.parent !== window);
  }, []);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        if (guide) setGuide(false);
        else if (wide) setWide(false);
        else if (embedded) back();
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [guide, wide, embedded]);
  const note = (
    <div className="note">
      <div className="tape" />
      <strong>{done.length === 3 ? "¡Listo!" : "Probá esto"}</strong>
      {tasks.map((t, i) => (
        <div key={t} className={done.includes(i) ? "checked" : ""}>
          <span>{done.includes(i) && <CheckIcon weight="bold" />}</span>
          {t}
        </div>
      ))}
      <small aria-live="polite">{done.length} de 3 pasos</small>
      <svg
        className="arrow"
        viewBox="0 0 130 90"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M118 7Q99 90 9 62m25-15L8 62l22 21" />
      </svg>
    </div>
  );
  return (
    <div
      className={
        "stage showcase " +
        id +
        (memory ? " memory" : "") +
        (browser ? " browser" : "") +
        (wide ? " expanded" : "") +
        (android ? " android" : "")
      }
    >
      <div className="tools">
        {embedded ? (
          <button className="back" onClick={back}>
            <ArrowLeftIcon />
            Volver a la ficha
          </button>
        ) : (
          <a href="/">
            <ArrowLeftIcon />
            Volver a la mesa
          </a>
        )}
        <button
          className="help"
          aria-label="Ver guía"
          onClick={() => setGuide(true)}
        >
          <NotePencilIcon />
          {done.length}/3
        </button>
        <button
          aria-label="Reiniciar demo"
          onClick={() => {
            setDone([]);
            restart((v) => v + 1);
          }}
        >
          <ArrowCounterClockwiseIcon />
          <span>Reiniciar</span>
        </button>
        <button
          aria-label={wide ? "Reducir" : "Ampliar"}
          onClick={() => setWide(!wide)}
        >
          {wide ? <ArrowsInSimpleIcon /> : <ArrowsOutSimpleIcon />}
        </button>
      </div>
      <main>
        <section className="info">
          <div className="tag">
            <i />{" "}
            {project.recorrido ? "Recorrido documental" : "Demo interactiva"}
          </div>
          <h1>{nombre}</h1>
          <p>{text}</p>
          <div className="role">{rol}</div>
          <Stack value={stack!} />
          <img src={"/objetos/" + id + ".webp"} alt="" className="souvenir" />
        </section>
        <div className="frame">
          <div className="phone">
            <div
              className="glass"
              style={
                memory
                  ? ({ "--accent": memory.color } as React.CSSProperties)
                  : undefined
              }
            >
              {browser && (
                <div className="address">
                  <b>● ● ●</b>
                  <span>{id}.demo</span>↻
                </div>
              )}
              <div className="status">
                9:41
                <i />
                <span>
                  <CellSignalFullIcon weight="fill" />
                  <WifiHighIcon weight="bold" />
                  <BatteryFullIcon weight="fill" />
                </span>
              </div>
              <div className="screen" key={version}>
                <div className="brand">
                  {Icon ? (
                    <Icon />
                  ) : id === "bloomaut" ? (
                    <VideoCameraIcon />
                  ) : id === "maular" ? (
                    <GraduationCapIcon />
                  ) : id === "agents" ? (
                    <DeviceMobileIcon />
                  ) : (
                    <FlagPennantIcon />
                  )}
                  {nombre}
                  {id === "bloomaut" && (
                    <button
                      className="toggle"
                      aria-label="Cambiar dispositivo"
                      onClick={() => platform(!android)}
                    >
                      {android ? "Android" : "iPhone"} ⇄
                    </button>
                  )}
                </div>
                <App
                  mark={(i) => setDone((d) => (d.includes(i) ? d : [...d, i]))}
                />
              </div>
              <div className="homebar" />
            </div>
          </div>
        </div>
        <div className="side">{note}</div>
      </main>
      <div className="disclaimer">
        {project.recorrido
          ? "Recorrido documental · Sin interfaz original"
          : "Simulación web con datos ficticios"}
      </div>
      {guide && (
        <button
          aria-label="Cerrar guía"
          className="overlay"
          onClick={() => setGuide(false)}
        >
          {note}
        </button>
      )}
    </div>
  );
}
function Return({
  action,
  label = "Volver",
}: {
  action: () => void;
  label?: string;
}) {
  return (
    <button className="return" onClick={action}>
      <ArrowLeftIcon />
      {label}
    </button>
  );
}
const lessons = [
  [
    "Tu primera frase",
    "Empezá por una pregunta que tu audiencia se haga todos los días.",
    "¿Te cuesta hablar frente a la cámara? A mí también. Hoy te cuento cómo empecé.",
  ],
  [
    "Mostrá el proceso",
    "Contá un paso concreto y explicá por qué te sirve.",
    "Antes de grabar, escribo tres ideas. Las leo en voz alta y me quedo con la más clara.",
  ],
  [
    "El cierre",
    "Terminá con una invitación fácil de responder.",
    "Ahora te toca a vos. ¿Qué idea te gustaría contar en tu primer video?",
  ],
];
function Bloomaut({ mark }: Steps) {
  const [page, go] = useState(0),
    [lesson, pick] = useState(0),
    [script, edit] = useState(""),
    [speed, pace] = useState(1),
    [playing, play] = useState(false),
    [pos, move] = useState(0);
  const words = script.trim().split(/\s+/);
  useEffect(() => {
    if (!playing) return;
    if (pos >= words.length) {
      play(false);
      return;
    }
    const tick = setTimeout(() => move(pos + 1), 460 / speed);
    return () => clearTimeout(tick);
  }, [playing, pos, speed, words.length]);
  const cursor = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = cursor.current;
    if (el) el.parentElement!.scrollTop = el.offsetTop - 45;
  }, [pos]);
  if (!page)
    return (
      <>
        <div className="banner studio">
          <span>Curso · 3 clases</span>
          <h2>
            Soltate frente
            <br />a cámara
          </h2>
          <VideoCameraIcon weight="duotone" />
        </div>
        <h2>Clases del curso</h2>
        {lessons.map(([title], i) => (
          <button
            className="line"
            key={title}
            onClick={() => {
              pick(i);
              edit(lessons[i][2]);
              go(1);
              mark(0);
            }}
          >
            <b>0{i + 1}</b>
            {title}
            <CaretRightIcon />
          </button>
        ))}
        <p className="hint">Elegí una clase y practicá con el teleprompter.</p>
      </>
    );
  if (page === 1)
    return (
      <>
        <Return action={() => go(0)} label="Curso" />
        <h2>{lessons[lesson][0]}</h2>
        <p>{lessons[lesson][1]}</p>
        <label>
          Tu guion
          <textarea
            maxLength={400}
            rows={6}
            value={script}
            onChange={(e) => edit(e.target.value)}
          />
        </label>
        <button
          disabled={!script.trim()}
          className="primary"
          onClick={() => {
            go(2);
            move(0);
            mark(1);
          }}
        >
          Abrir teleprompter
          <ArrowRightIcon />
        </button>
        <p className="hint">Podés editar el ejemplo. No se activa la cámara.</p>
      </>
    );
  return (
    <>
      <Return
        label="Editar guion"
        action={() => {
          play(false);
          go(1);
        }}
      />
      <div className="reader">
        <small>
          ENSAYO · {Math.min(pos + 1, words.length)} / {words.length}
        </small>
        <div>
          {words.map((w, i) => (
            <span
              key={i}
              ref={pos === i ? cursor : null}
              className={i < pos ? "read" : pos === i ? "current" : ""}
            >
              {w}{" "}
            </span>
          ))}
        </div>
      </div>
      <div className="speeds">
        {[0.75, 1, 1.5].map((s) => (
          <button key={s} aria-pressed={speed === s} onClick={() => pace(s)}>
            {s}×
          </button>
        ))}
      </div>
      <button
        className="primary"
        onClick={() => {
          if (pos >= words.length) move(0);
          play(!playing);
          mark(2);
        }}
      >
        {playing ? <PauseIcon /> : <PlayIcon />}
        {playing
          ? "Pausar"
          : pos >= words.length
            ? "Repetir"
            : "Iniciar lectura"}
      </button>
    </>
  );
}
function Maular({ mark }: Steps) {
  const [page, go] = useState(0),
    [name, rename] = useState("Ana López"),
    [area, select] = useState("Matemática"),
    [seconds, setSeconds] = useState(0),
    [review, setReview] = useState(false);
  const running = page === 2 || review;
  useEffect(() => {
    if (!running) return;
    if (seconds >= 6) {
      setReview(false);
      go(3);
      return;
    }
    const tick = setTimeout(() => setSeconds(seconds + 1), 1000);
    return () => clearTimeout(tick);
  }, [seconds, running]);
  const lines = [
    "¡Hola! Soy " + name + ".",
    "Enseño " + area.toLowerCase() + ".",
    "Quiero aprender junto a otros docentes.",
  ];
  if (!page)
    return (
      <>
        <div className="banner school">
          <span>Programa de mentorías</span>
          <h2>Tu postulación</h2>
          <BookOpenIcon weight="duotone" />
        </div>
        <h2>Perfil docente</h2>
        <label>
          Nombre
          <input
            value={name}
            maxLength={26}
            onChange={(e) => rename(e.target.value)}
          />
        </label>
        <label>
          Orientación
          <select value={area} onChange={(e) => select(e.target.value)}>
            {["Matemática", "Lengua", "Ciencias naturales", "Inglés"].map(
              (a) => (
                <option key={a}>{a}</option>
              ),
            )}
          </select>
        </label>
        <button
          className="primary"
          disabled={!name.trim()}
          onClick={() => {
            go(1);
            mark(0);
          }}
        >
          Continuar
          <ArrowRightIcon />
        </button>
        <p className="hint">Usá un perfil ficticio para esta práctica.</p>
      </>
    );
  if (page === 4)
    return (
      <>
        <div className="banner school">
          <CheckCircleIcon />
          <span>Postulación de prueba</span>
          <h2>En revisión</h2>
        </div>
        <h2>{name}</h2>
        <p>
          Mentoría de {area}. En la app, el equipo revisaría tu perfil y el
          video.
        </p>
        <p className="hint">No se envió ningún dato.</p>
        <button className="choice" onClick={() => go(0)}>
          Volver al perfil
        </button>
      </>
    );
  return (
    <>
      {!running && <Return label="Perfil" action={() => go(0)} />}
      <h2>{page === 3 ? "Vista previa" : "Video de presentación"}</h2>
      <div className="clip">
        <span>
          {page === 2 ? "● REC" : review ? "▶ REPRODUCIENDO" : "TOMA DE PRUEBA"}{" "}
          · 0:0{seconds}
        </span>
        <svg viewBox="0 0 260 155" aria-hidden>
          <path fill="#ffc95a" d="M55 158Q55 95 130 95T205 158" />
          <ellipse cx="130" cy="80" rx="55" ry="61" fill="#332233" />
          <rect x="116" y="86" width="28" height="33" rx="14" fill="#c67550" />
          <ellipse cx="130" cy="71" rx="37" ry="39" fill="#efaa7b" />
          <path
            fill="#332233"
            d="M88 70Q92 14 134 24T170 74Q145 67 125 45Q117 62 88 70"
          />
          <g fill="#382325">
            <circle cx="116" cy="74" r="3" />
            <circle cx="143" cy="74" r="3" />
            <ellipse
              cx="130"
              cy="90"
              rx="7"
              ry={running && seconds % 2 ? 5 : 2}
            />
          </g>
        </svg>
        <b>{lines[Math.min(Math.floor(seconds / 2), 2)]}</b>
      </div>
      {page === 3 ? (
        <>
          <div className="speeds">
            <button
              onClick={() => {
                setSeconds(0);
                setReview(false);
                go(1);
              }}
            >
              Otra toma
            </button>
            <button
              onClick={() => {
                if (seconds >= 6) setSeconds(0);
                setReview(!review);
              }}
            >
              {review ? "Pausar" : "Reproducir"}
            </button>
          </div>
          <button
            className="primary"
            onClick={() => {
              setReview(false);
              go(4);
              mark(2);
            }}
          >
            Enviar postulación
          </button>
        </>
      ) : (
        <>
          <p className="hint">
            Simulación de 6 segundos sin cámara ni micrófono.
          </p>
          <button
            className="primary"
            onClick={() => {
              if (page === 2) {
                go(3);
                setSeconds(6);
              } else {
                go(2);
                setSeconds(0);
                mark(1);
              }
            }}
          >
            <RecordIcon />
            {page === 2 ? "Finalizar toma" : "Simular grabación"}
          </button>
        </>
      )}
    </>
  );
}
const clubs = ["Río Norte", "Las Palmas", "Yaguaretés", "Los Ceibos"];
function Scrumit({ mark }: Steps) {
  const [team, choose] = useState(0),
    [tab, open] = useState(0),
    [match, show] = useState(-1);
  const games = [
    {
      a: 0,
      b: 1,
      date: "Sáb 17 oct",
      time: "16:00",
      place: "Cancha del Río",
      score: "",
    },
    {
      a: 2,
      b: 3,
      date: "Dom 18 oct",
      time: "15:30",
      place: "Parque Sur",
      score: "",
    },
    {
      a: 0,
      b: 2,
      date: "Sáb 10 oct",
      time: "16:00",
      place: "Cancha del Río",
      score: "24 – 12",
    },
    {
      a: 1,
      b: 3,
      date: "Dom 11 oct",
      time: "15:30",
      place: "Las Palmas",
      score: "18 – 10",
    },
  ];
  const card = (i: number) => {
    const g = games[i];
    return (
      <div className="pitch">
        <small>
          {g.score ? "Resultado final" : "Próximo partido"} · Primera
        </small>
        <div className="sides">
          {[g.a, g.b].map((t) => (
            <div key={t}>
              <ShieldChevronIcon weight="duotone" />
              {clubs[t]}
            </div>
          ))}
          <b>{g.score || "VS"}</b>
        </div>
        <span>
          {g.date} · {g.time} h
        </span>
      </div>
    );
  };
  function reveal(i: number) {
    show(i);
    mark(0);
  }
  if (match >= 0)
    return (
      <>
        <Return action={() => show(-1)} />
        {card(match)}
        <h2>{games[match].place}</h2>
        <p>Torneo del Litoral · Fecha {games[match].score ? 5 : 6}</p>
        <p>
          {games[match].score
            ? "Partido finalizado. Consultá cómo quedaron los equipos."
            : "Encuentro del plantel una hora antes del inicio. Traé tu camiseta y protector bucal."}
        </p>
        <button
          className="primary"
          onClick={() => {
            show(-1);
            open(1);
            mark(1);
          }}
        >
          Calendario
        </button>
      </>
    );
  return (
    <>
      <label className="club">
        Mi club
        <select value={team} onChange={(e) => choose(+e.target.value)}>
          {clubs.map((c, i) => (
            <option key={c} value={i}>
              {c}
            </option>
          ))}
        </select>
      </label>
      <div className="speeds">
        {["Inicio", "Calendario", "Tabla"].map((t, i) => (
          <button
            key={t}
            aria-pressed={tab === i}
            onClick={() => {
              open(i);
              if (i) mark(i);
            }}
          >
            {t}
          </button>
        ))}
      </div>
      {tab === 0 ? (
        <>
          {card(team < 2 ? 0 : 1)}
          <button className="primary" onClick={() => reveal(team < 2 ? 0 : 1)}>
            Ver partido <CaretRightIcon />
          </button>
          <h2>Último resultado</h2>
          <button className="line" onClick={() => reveal(2 + (team % 2))}>
            {clubs[team % 2]} {games[2 + (team % 2)].score}{" "}
            {clubs[2 + (team % 2)]}
            <CaretRightIcon />
          </button>
        </>
      ) : tab === 1 ? (
        <>
          <h2>Octubre · Primera</h2>
          {games.map((g, i) => (
            <button key={i} className="line" onClick={() => reveal(i)}>
              <CalendarDotsIcon />
              <span>
                {clubs[g.a]} vs. {clubs[g.b]}
                <small>
                  {g.date} · {g.score || g.time + " h"}
                </small>
              </span>
              <CaretRightIcon />
            </button>
          ))}
        </>
      ) : (
        <>
          <h2>Torneo del Litoral</h2>
          <p className="hint">Primera · Al cierre de la fecha 5</p>
          <div className="ranking">
            <b>#</b>
            <b>Club</b>
            <b>PJ</b>
            <b>Pts.</b>
          </div>
          {clubs.map((c, i) => (
            <div key={c} className={"ranking " + (team === i ? "mine" : "")}>
              {i + 1}
              <strong>{c}</strong>5<b>{[21, 17, 12, 8][i]}</b>
            </div>
          ))}
          <p className="hint">Tu club está en el puesto {team + 1}.</p>
        </>
      )}
    </>
  );
}
function Agents({ mark }: Steps) {
  const [linked, link] = useState(false),
    [events, setEvents] = useState<{ type: string; synced: boolean }[]>([]),
    [panel, show] = useState(false);
  const pending = events.filter((e) => !e.synced).length;
  function simulate(type: string) {
    setEvents([{ type, synced: false }, ...events]);
    mark(1);
  }
  if (!linked)
    return (
      <>
        <div className="banner pairing">
          <span>Equipo de atención</span>
          <h2>Vinculá tu Android</h2>
          <DeviceMobileIcon weight="duotone" />
        </div>
        <div className="qr">
          <QrCodeIcon weight="duotone" />
          <b>Terminal 04 · Ventas</b>
          <small>QR ilustrativo</small>
        </div>
        <button
          className="primary"
          onClick={() => {
            link(true);
            mark(0);
          }}
        >
          Simular vinculación
        </button>
        <p className="hint">No se accede a tu cámara, agenda ni mensajes.</p>
      </>
    );
  const list = panel ? events.filter((e) => e.synced) : events;
  return (
    <>
      <div className="terminal">
        <small>● Conectado · Terminal 04</small>
        <h2>{panel ? "Panel del equipo" : pending + " por sincronizar"}</h2>
      </div>
      {panel ? (
        <Return label="Volver al dispositivo" action={() => show(false)} />
      ) : (
        <>
          <h2>Simular evento</h2>
          <div className="speeds">
            <button onClick={() => simulate("Llamada")}>
              <PhoneIcon />
              Llamada
            </button>
            <button onClick={() => simulate("SMS")}>
              <ChatCircleIcon />
              SMS
            </button>
          </div>
          <button
            className="primary"
            disabled={!pending}
            onClick={() => {
              setEvents(events.map((e) => ({ ...e, synced: true })));
              show(true);
              mark(2);
            }}
          >
            <CloudArrowUpIcon />
            Sincronizar {pending || ""}
          </button>
          <button className="choice" onClick={() => show(true)}>
            Ver panel del equipo
            <CaretRightIcon />
          </button>
        </>
      )}
      <h2>{panel ? "Eventos recibidos" : "Actividad local"}</h2>
      {!list.length && (
        <p className="hint">
          {panel
            ? "Todavía no se sincronizaron eventos."
            : "Elegí una llamada o un SMS de prueba para crear el primer registro."}
        </p>
      )}
      {list.map((e, i) => (
        <div className="line" key={i}>
          {e.type === "SMS" ? <ChatCircleIcon /> : <PhoneIcon />}
          <span>
            {e.type} · Contacto {list.length - i}
            <small>{e.synced ? "Sincronizado" : "Pendiente de envío"}</small>
          </span>
          {e.synced ? <CheckCircleIcon /> : <ClockIcon />}
        </div>
      ))}
    </>
  );
}
