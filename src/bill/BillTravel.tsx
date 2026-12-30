import { Stack } from "../Stack";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeftIcon,
  ArrowCounterClockwiseIcon,
  ArrowsOutSimpleIcon,
  ArrowsInSimpleIcon,
  WifiHighIcon,
  BatteryFullIcon,
  CellSignalFullIcon,
  AirplaneTiltIcon,
  CaretDownIcon,
  CaretRightIcon,
  PlusIcon,
  CheckIcon,
  ReceiptIcon,
  BedIcon,
  GasPumpIcon,
  ForkKnifeIcon,
  TaxiIcon,
  XIcon,
  TrashIcon,
  PencilSimpleIcon,
  CameraIcon,
  MapPinIcon,
  CheckCircleIcon,
  ArrowUpRightIcon,
  NotePencilIcon,
} from "@phosphor-icons/react";

const states = ["Todos", "Pendiente", "Aprobado", "Rechazado"] as const;
type Filter = (typeof states)[number];
type Expense = {
  id: number;
  name: string;
  amount: number;
  date: string;
  state: Exclude<Filter, "Todos">;
  photo?: string;
};
const trips = [
  {
    name: "Viaje a Córdoba",
    budget: 500000,
    items: [
      {
        id: 4,
        name: "Almuerzo",
        amount: 18000,
        date: "2026-01-17",
        state: "Pendiente",
      },
      {
        id: 3,
        name: "Combustible",
        amount: 45000,
        date: "2026-01-16",
        state: "Aprobado",
      },
      {
        id: 2,
        name: "Hotel Centro",
        amount: 120000,
        date: "2026-01-15",
        state: "Aprobado",
      },
      {
        id: 1,
        name: "Taxi al hotel",
        amount: 10000,
        date: "2026-01-15",
        state: "Rechazado",
      },
    ],
  },
  {
    name: "Viaje a Rosario",
    budget: 280000,
    items: [
      {
        id: 2,
        name: "Hotel del Río",
        amount: 90000,
        date: "2026-01-14",
        state: "Pendiente",
      },
      {
        id: 1,
        name: "Taxi",
        amount: 8500,
        date: "2026-01-13",
        state: "Aprobado",
      },
    ],
  },
] satisfies { name: string; budget: number; items: Expense[] }[];
const money = (value: number) =>
  "$ " +
  value.toLocaleString("es-AR", {
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  });
const day = (d: string) =>
  new Date(d + "T12:00:00").toLocaleDateString("es-AR", {
    day: "numeric",
    month: "short",
  });
const tasks = ["Adjuntá un ticket", "Guardá el gasto", "Revisá los pendientes"];
const sample = {
  id: 0,
  name: "Café del centro",
  date: "2026-01-18",
  amount: 15000,
  state: "Pendiente",
} as const;
function Ticket({ item = sample }: { item?: Expense }) {
  return (
    <div className="ticket">
      <b>{item.name}</b>
      <div>COMPROBANTE · DEMO</div>
      <hr />
      {item.date.split("-").reverse().join("/")} &nbsp; Nº{" "}
      {String(
        item.id > 100 ? String(item.id).slice(-4) : item.id || 5,
      ).padStart(4, "0")}
      <hr />
      <strong>TOTAL &nbsp; {money(item.amount)}</strong>
      <div className="barcode" />
      BILL TRAVEL
    </div>
  );
}
function Landscape() {
  return (
    <svg
      className="land"
      viewBox="0 0 330 160"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <circle cx="277" cy="81" r="32" fill="#ffcd80" />
      <path
        d="M0 98L50 79 85 92 130 80 160 88 224 51 242 66 249 62 280 85 312 54 330 62V160H0"
        fill="#a89afc"
      />
      <path
        d="M200 65l24-14 18 15 7-4 14 11-15-6-6 5-18-14-6 7-3-4z"
        fill="#f5edff"
      />
      <path
        d="M0 90Q70 71 151 101L195 78 219 91 244 79 278 95 330 65V160H0"
        fill="#8171ee"
      />
      <path
        d="M0 82Q50 80 124 104L172 93 212 109Q288 83 330 89V160H0"
        fill="#5949c7"
      />
      <path d="M0 90Q150 132 241 105L330 92V160H0" fill="#382e9b" />
      <path
        d="M142 33Q226 78 287 28"
        fill="none"
        stroke="white"
        strokeDasharray="4 5"
        opacity=".7"
      />
    </svg>
  );
}
type View = "home" | "new" | "details" | "edit" | "boxes" | "delete";
export default function BillTravel({ offline = false }: { offline?: boolean }) {
  const [items, setItems] = useState<Expense[][]>(() =>
    trips.map((t) => t.items),
  );
  const [box, setBox] = useState(0);
  const [filter, setFilter] = useState<Filter>("Todos");
  const [view, setView] = useState<View>("home");
  const [selected, setSelected] = useState<Expense>(sample);
  const [done, setDone] = useState([false, false, false]);
  const [embedded, setEmbedded] = useState(false);
  useEffect(() => setEmbedded(window.parent !== window), []);
  function volver() {
    window.parent.postMessage("demo:volver", "*");
  }
  const [wide, setWide] = useState(false);
  const [guide, setGuide] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [photo, setPhoto] = useState("");
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState<string>(sample.date);
  const viewport = useRef<HTMLDivElement>(null);
  const photos = useRef(new Set<string>());
  const current = items[box],
    trip = trips[box];
  const spent =
    current.reduce((v, x) => v + Math.round(x.amount * 100), 0) / 100;
  const balance = trip.budget - spent;
  const visible = current.filter(
    (x) => filter === "Todos" || x.state === filter,
  );
  const complete = done.every(Boolean);
  useEffect(() => {
    const list = photos.current;
    return () => list.forEach((src) => URL.revokeObjectURL(src));
  }, []);
  useEffect(() => {
    if (notice) {
      const id = setTimeout(() => setNotice(""), 2600);
      return () => clearTimeout(id);
    }
  }, [notice]);
  useEffect(() => {
    viewport.current?.scrollTo(0, 0);
    viewport.current?.focus({ preventScroll: true });
    setError("");
  }, [view, box]);
  useEffect(() => {
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        if (guide) setGuide(false);
        else if (view !== "home")
          setView(view === "edit" || view === "delete" ? "details" : "home");
        else if (wide) setWide(false);
        else if (embedded) {
          e.preventDefault();
          volver();
        }
      }
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [guide, view, wide, embedded]);
  function reset() {
    photos.current.forEach((src) => URL.revokeObjectURL(src));
    photos.current.clear();
    setItems(trips.map((t) => t.items));
    setDone([false, false, false]);
    setView("home");
    setFilter("Todos");
    setBox(0);
    setGuide(false);
    setNotice("");
    setPhoto("");
    setSelected(sample);
    viewport.current?.scrollTo(0, 0);
  }
  function form(x?: Expense) {
    setPhoto(x?.photo || "");
    setName(x?.name || "");
    setDate(x?.date || sample.date);
    setAmount(x ? String(x.amount).replace(".", ",") : "");
    setView(x ? "edit" : "new");
  }
  function update(list: Expense[], message: string) {
    setItems(items.map((prev, i) => (i === box ? list : prev)));
    setFilter("Todos");
    setView("home");
    setNotice(message);
  }
  function attach(value: string) {
    setPhoto(value);
    setError("");
    setDone([true, done[1], done[2]]);
    if (value === "demo") {
      if (!amount) setAmount("15.000");
      if (!name) setName(sample.name);
    }
  }
  function save() {
    const raw = amount.trim().replace(/^\$\s*/, "");
    const value = Number(
      raw.replace(/\.(?=\d{3}(\.|,|$))/g, "").replace(",", "."),
    );
    if (
      !/^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:[.,]\d{1,2})?$/.test(raw) ||
      !(value > 0) ||
      value > 1000000
    )
      return setError("Ingresá un importe entre $ 0,01 y $ 1.000.000.");
    if (!name.trim() || !date)
      return setError("Completá la descripción y la fecha.");
    if (!photo) return setError("Adjuntá un ticket o usá el ejemplo.");
    const editing = view === "edit";
    const entry: Expense = {
      id: editing ? selected.id : Date.now(),
      name: name.trim(),
      amount: value,
      date,
      state: "Pendiente",
      photo,
    };
    update(
      editing
        ? current.map((x) => (x.id === entry.id ? entry : x))
        : [entry, ...current],
      editing ? "Gasto actualizado" : "Gasto registrado",
    );
    setDone([true, done[1] || !editing, done[2]]);
  }
  const back = view === "edit" || view === "delete" ? "details" : "home";
  const note = (
    <div className="note">
      <div className="tape" />
      <strong>{complete ? "¡Listo!" : "Probá esto"}</strong>
      {tasks.map((t, i) => (
        <div key={t} className={done[i] ? "checked" : ""}>
          <span>{done[i] && <CheckIcon weight="bold" />}</span>
          {t}
        </div>
      ))}
      <small aria-live="polite">{done.filter(Boolean).length} de 3 pasos</small>
      <svg
        className="arrow"
        viewBox="0 0 130 90"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M118 7Q99 90 9 62m25-15L8 62l22 21" />
      </svg>
    </div>
  );
  return (
    <div className={"stage" + (wide ? " expanded" : "")}>
      <div className="tools">
        {embedded ? (
          <button className="back" onClick={volver}>
            <ArrowLeftIcon weight="bold" />
            Volver a la ficha
          </button>
        ) : (
          <a href={offline ? "https://homero-gazze.vercel.app/" : "/"}>
            <ArrowLeftIcon weight="bold" />
            Volver a la mesa
          </a>
        )}
        <button
          className="help"
          aria-expanded={guide}
          onClick={() => setGuide(!guide)}
        >
          <NotePencilIcon /> {done.filter(Boolean).length}/3
        </button>
        <button onClick={reset} aria-label="Reiniciar demo">
          <ArrowCounterClockwiseIcon weight="bold" />
          <span>Reiniciar</span>
        </button>
        <button
          aria-label={wide ? "Reducir" : "Ampliar"}
          onClick={() => {
            setWide(!wide);
            setGuide(false);
          }}
        >
          {wide ? (
            <ArrowsInSimpleIcon weight="bold" />
          ) : (
            <ArrowsOutSimpleIcon weight="bold" />
          )}
        </button>
      </div>
      <main>
        <section className="info">
          <div className="tag">
            <i /> Demo interactiva
          </div>
          <h1>Bill Travel</h1>
          <p>
            Registrá tus viáticos, adjuntá comprobantes y controlá cuánto te
            queda para el viaje.
          </p>
          <div className="role">Mobile Developer · 2023</div>
          <Stack value="React Native · TypeScript · Redux Toolkit"/>
          <button
            className="paper"
            title="Usar ticket de ejemplo"
            aria-label="Cargar gasto del ticket de la mesa"
            disabled={view !== "home" && view !== "new"}
            onClick={() => {
              if (view === "home") {
                form();
                setAmount("15.000");
                setName(sample.name);
                setPhoto("demo");
                setDone([true, done[1], done[2]]);
              } else attach("demo");
            }}
          >
            <Ticket />
          </button>
        </section>
        <div className="frame">
          <div className="phone">
            <div className="glass">
              <div className="status">
                9:41
                <i />
                <span>
                  <CellSignalFullIcon weight="fill" />
                  <WifiHighIcon weight="bold" />
                  <BatteryFullIcon weight="fill" />
                </span>
              </div>
              <div className="screen" ref={viewport} tabIndex={-1} key={view}>
                {view === "home" ? (
                  <>
                    <div className="logo">
                      <span>
                        <AirplaneTiltIcon weight="fill" />
                      </span>
                      Bill Travel
                    </div>
                    <button className="trip" onClick={() => setView("boxes")}>
                      <MapPinIcon weight="fill" />
                      {trip.name}
                      <CaretDownIcon weight="bold" />
                    </button>
                    <div className="balance">
                      <Landscape />
                      <AirplaneTiltIcon weight="fill" />
                      <span>Saldo disponible</span>
                      <b>{money(balance)}</b>
                      <div>
                        <span>
                          Presupuesto<strong>{money(trip.budget)}</strong>
                        </span>
                        <span>
                          Gastado<strong>{money(spent)}</strong>
                        </span>
                      </div>
                    </div>
                    <button className="primary" onClick={() => form()}>
                      <PlusIcon weight="bold" />
                      Registrar gasto
                    </button>
                    <h2>Movimientos</h2>
                    <div className="filters">
                      {states.map((s) => (
                        <button
                          key={s}
                          aria-pressed={filter === s}
                          onClick={() => {
                            setFilter(s);
                            setNotice("");
                            if (s === "Pendiente")
                              setDone([done[0], done[1], true]);
                          }}
                        >
                          {s === "Todos" ? s : s + "s"}
                        </button>
                      ))}
                    </div>
                    {visible.map((x) => {
                      const Icon =
                        (
                          {
                            1: TaxiIcon,
                            2: BedIcon,
                            3: GasPumpIcon,
                            4: ForkKnifeIcon,
                          } as Record<number, typeof BedIcon>
                        )[x.id] || ReceiptIcon;
                      return (
                        <button
                          key={x.id}
                          className="row"
                          onClick={() => {
                            setSelected(x);
                            setView("details");
                          }}
                        >
                          <span className={"symbol s" + x.id}>
                            <Icon weight="duotone" />
                          </span>
                          <span>
                            {x.name}
                            <small>{day(x.date)}</small>
                          </span>
                          <span>
                            −{money(x.amount)}
                            <small className={x.state}>{x.state}</small>
                          </span>
                          <CaretRightIcon />
                        </button>
                      );
                    })}
                    {!visible.length && (
                      <p>No hay movimientos en este estado.</p>
                    )}
                  </>
                ) : (
                  <>
                    <div className="heading">
                      <button aria-label="Volver" onClick={() => setView(back)}>
                        <ArrowLeftIcon weight="bold" />
                      </button>
                      <h2>
                        {
                          {
                            boxes: "Mis cajas",
                            details: "Detalle del gasto",
                            new: "Nuevo gasto",
                            edit: "Editar gasto",
                            delete: "Eliminar gasto",
                          }[view]
                        }
                      </h2>
                    </div>
                    {view === "boxes" ? (
                      trips.map((t, i) => (
                        <button
                          key={i}
                          className="choice"
                          onClick={() => {
                            setBox(i);
                            setFilter("Todos");
                            setView("home");
                          }}
                        >
                          {t.name}
                          {box === i ? <CheckIcon /> : <CaretRightIcon />}
                        </button>
                      ))
                    ) : view === "details" ? (
                      <>
                        <div className="detail">
                          <strong>{selected.name}</strong>
                          <b>{money(selected.amount)}</b>
                          <span className={selected.state}>
                            {selected.state}
                          </span>
                          <p>
                            {trip.name} ·{" "}
                            {selected.date.split("-").reverse().join("/")}
                          </p>
                          {selected.photo && selected.photo !== "demo" ? (
                            <img src={selected.photo} alt="Comprobante" />
                          ) : (
                            <Ticket item={selected} />
                          )}
                        </div>
                        {selected.state === "Pendiente" && (
                          <>
                            <button
                              className="primary"
                              onClick={() => form(selected)}
                            >
                              <PencilSimpleIcon />
                              Editar gasto
                            </button>
                            <button
                              className="danger"
                              onClick={() => setView("delete")}
                            >
                              <TrashIcon />
                              Eliminar gasto
                            </button>
                          </>
                        )}
                      </>
                    ) : view === "delete" ? (
                      <>
                        <p>
                          ¿Eliminar «{selected.name}»? Los{" "}
                          {money(selected.amount)} volverán al saldo disponible.
                        </p>
                        <button
                          className="primary"
                          onClick={() =>
                            update(
                              current.filter((x) => x.id !== selected.id),
                              "Gasto eliminado",
                            )
                          }
                        >
                          Sí, eliminar
                        </button>
                        <button
                          className="danger"
                          onClick={() => setView("details")}
                        >
                          Cancelar
                        </button>
                      </>
                    ) : (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          save();
                        }}
                      >
                        <p>{trip.name} · Pesos argentinos</p>
                        <label>
                          Importe ($)
                          <input
                            inputMode="decimal"
                            placeholder="15.000"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                          />
                        </label>
                        <label>
                          Descripción
                          <input
                            maxLength={48}
                            placeholder="Ej. Café del centro"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                          />
                        </label>
                        <label>
                          Fecha
                          <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                          />
                        </label>
                        <strong>Comprobante</strong>
                        {photo ? (
                          <button
                            type="button"
                            className="choice"
                            onClick={() => setPhoto("")}
                          >
                            <CheckCircleIcon />
                            {photo === "demo"
                              ? "Ticket de ejemplo"
                              : "Foto adjunta"}
                            <XIcon />
                          </button>
                        ) : (
                          <>
                            <button
                              type="button"
                              className="choice"
                              onClick={() => {
                                attach("demo");
                              }}
                            >
                              <ReceiptIcon />
                              Usar ticket de ejemplo
                              <ArrowUpRightIcon />
                            </button>
                            <label className="upload">
                              <CameraIcon />
                              Elegir foto local
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                  const f = e.target.files?.[0];
                                  if (!f) return;
                                  if (
                                    !f.type.startsWith("image/") ||
                                    f.size > 10000000
                                  )
                                    return setError(
                                      "Elegí una imagen de hasta 10 MB.",
                                    );
                                  const u = URL.createObjectURL(f);
                                  photos.current.add(u);
                                  attach(u);
                                }}
                              />
                            </label>
                          </>
                        )}
                        {error && (
                          <p className="error" role="alert">
                            {error}
                          </p>
                        )}
                        <button className="primary">
                          {view === "new" ? "Guardar gasto" : "Guardar cambios"}
                        </button>
                        <small>Demo local. No se envían datos ni fotos.</small>
                      </form>
                    )}
                  </>
                )}
              </div>
              {notice && view === "home" && (
                <div className="toast" role="status">
                  <CheckCircleIcon />
                  {notice}
                </div>
              )}
              <div className="homebar" />
            </div>
          </div>
        </div>
        <div className="side">{note}</div>
      </main>
      <div className="disclaimer">Simulación web con datos ficticios</div>
      {guide && (
        <button
          className="overlay"
          aria-label="Cerrar guía"
          onClick={() => setGuide(false)}
        >
          {note}
        </button>
      )}
    </div>
  );
}
