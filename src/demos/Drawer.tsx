import { useState, useEffect, useRef, type ReactNode } from "react";
import {
  WalletIcon,
  FlowerLotusIcon,
  MapTrifoldIcon,
  DeviceMobileIcon,
  KeyIcon,
  BagIcon,
  TicketIcon,
  GraduationCapIcon,
  CarIcon,
  BookOpenIcon,
  NewspaperIcon,
  SwapIcon,
  ScanIcon,
  CreditCardIcon,
  MaskHappyIcon,
  FlagCheckeredIcon,
} from "@phosphor-icons/react";

type Steps = { mark: (i: number) => void };
function spec(
  App: (s: Steps) => ReactNode,
  Icon: typeof WalletIcon,
  color: string,
  text: string,
  tasks: [string, string, string],
) {
  return { App, Icon, color, text, tasks };
}
export const drawerSpecs = {
  small: spec(
    Small,
    WalletIcon,
    "#285947",
    "Explorá una campaña de Small y calculá un retiro en Small Wallet. Cada producto tiene sus propios datos.",
    ["Abrí la campaña", "Pasá a Wallet", "Simulá un retiro"],
  ),
  geral: spec(
    Geral,
    GraduationCapIcon,
    "#ac1255",
    "Elegí un curso del catálogo de ejemplo y llevate una idea para tu próxima publicación.",
    ["Elegí un curso", "Mirá el programa", "Abrí una lección"],
  ),
  "corrientes-viva": spec(
    Corrientes,
    MapTrifoldIcon,
    "#126365",
    "Explorá un plano ilustrativo de la ciudad y guardá un lugar en tu álbum.",
    ["Tocá un punto", "Guardá la ficha", "Abrí tu álbum"],
  ),
  ludela: spec(
    Ludela,
    DeviceMobileIcon,
    "#355194",
    "Recorré el encargo de iOS documentado en Workana. No hay pantallas originales disponibles.",
    ["Leé el encargo", "Revisá el alcance", "Consultá la entrega"],
  ),
  daxes: spec(
    Daxes,
    KeyIcon,
    "#654311",
    "Seguí el viaje de un código entre la app y una billetera simulada.",
    ["Conectá la cuenta", "Generá un código", "Simulá la firma"],
  ),
  soulflow: spec(
    Yoga,
    FlowerLotusIcon,
    "#7b4753",
    "Encontrá una práctica y reservá tu lugar en la agenda de ejemplo.",
    ["Elegí la práctica", "Elegí el horario", "Reservá un lugar"],
  ),
  kantina: spec(
    Kantina,
    BagIcon,
    "#ad390b",
    "Prepará un pedido de prueba y revisá el total del carrito antes de confirmar.",
    ["Sumá un producto", "Revisá el carrito", "Confirmá el pedido"],
  ),
  laposta: spec(
    Posta,
    TicketIcon,
    "#5a2777",
    "Armá tu salida a Santa Ana con entradas de muestra.",
    ["Elegí el lote", "Marcá la cantidad", "Emití tu entrada"],
  ),
  "mask-detector": spec(
    Mask,
    MaskHappyIcon,
    "#11677b",
    "Recorré la clasificación con ejemplos preetiquetados. La cámara y el modelo están desactivados.",
    ["Elegí una escena", "Mostrá la etiqueta", "Compará las dos"],
  ),
  nequi: spec(
    Nequi,
    CreditCardIcon,
    "#662579",
    "Explorá el saldo de una billetera ficticia. Prototipo independiente.",
    ["Mostrá el saldo", "Abrí movimientos", "Elegí un registro"],
  ),
  uber: spec(
    Uber,
    CarIcon,
    "#1e3433",
    "Simulá el inicio de un viaje sin usar tu ubicación ni pedir un auto.",
    ["Entrá como invitado", "Elegí un destino", "Revisá la ruta"],
  ),
  "2fast2furious": spec(
    Race,
    FlagCheckeredIcon,
    "#a32421",
    "Minijuego original de tres obstáculos. Usá las flechas o los botones para cambiar de carril.",
    ["Largá", "Cambiá de carril", "Llegá a la meta"],
  ),
  mikkabook: spec(
    Book,
    BookOpenIcon,
    "#274575",
    "Un cuento ilustrativo creado para el portfolio, inspirado en el cambio de escenas del proyecto en Unity.",
    ["Abrí el libro", "Encendé las estrellas", "Pasá la página"],
  ),
  "ai-news": spec(
    News,
    NewspaperIcon,
    "#234394",
    "Usá frases de ejemplo para navegar las noticias sin activar el micrófono.",
    ["Elegí un comando", "Abrí una noticia", "Siguiente noticia"],
  ),
  uniswap: spec(
    Swap,
    SwapIcon,
    "#aa246d",
    "Explorá una conversión con precios ficticios. Las operaciones se quedan en esta pantalla.",
    ["Elegí el monto", "Revisá el cambio", "Simulá el intercambio"],
  ),
  "face-recognition": spec(
    Face,
    ScanIcon,
    "#3e4b85",
    "Explorá los archivos del prototipo y el límite de lo implementado.",
    ["Revisá la app", "Revisá el modelo", "Consultá el estado"],
  ),
};
function Hero({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="memory-hero">
      <span>{label}</span>
      <strong>{children}</strong>
    </div>
  );
}
function Options({
  items,
  pick,
  value = -1,
}: {
  items: string[];
  pick: (i: number) => void;
  value?: number;
}) {
  return (
    <div className="memory-options">
      {items.map((item, i) => (
        <button key={item} aria-pressed={i === value} onClick={() => pick(i)}>
          {item}
          <b>{value === i ? "✓" : "›"}</b>
        </button>
      ))}
    </div>
  );
}
function Action({
  children,
  onClick,
}: {
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <button className="memory-action" onClick={onClick}>
      {children}
    </button>
  );
}
function Result({ children }: { children: ReactNode }) {
  return (
    <div className="memory-result" role="status">
      {children}
    </div>
  );
}
function money(n: number) {
  return "$" + n.toLocaleString("es-AR");
}
function useSteps({ mark }: Steps) {
  const [step, set] = useState(0);
  function next(n: number) {
    set(n);
    if (n > 0) mark(n - 1);
  }
  return { step, next };
}
function Small(s: Steps) {
  const { step, next } = useSteps(s),
    [amount, set] = useState(5000);
  return step < 2 ? (
    <>
      <Hero label="Small · Campañas">Verano en la costa</Hero>
      <p>Redes sociales · 3 publicaciones</p>
      {!step ? (
        <>
          <div className="campaign-stats">
            <b>Alcance de la semana</b>
            <strong>2.480 personas</strong>
            <div aria-hidden="true">
              {[31, 48, 42, 72, 59, 90, 74].map((h, i) => (
                <span key={i}>
                  <i style={{ height: h + "%" }} />
                  {"LMXJVSD"[i]}
                </span>
              ))}
            </div>
          </div>
          <Action onClick={() => next(1)}>Abrir campaña</Action>
        </>
      ) : (
        <>
          <Result>Calendario editorial</Result>
          <p>Lun 12 · Presentación de la marca</p>
          <p>Mié 14 · Historias del equipo</p>
          <p>Vie 16 · Cierre de temporada</p>
          <Action onClick={() => next(2)}>Ir a Small Wallet →</Action>
        </>
      )}
    </>
  ) : (
    <>
      <Hero label="Wallet · Saldo en ARS">
        {money(30000 - (step === 3 ? amount : 0))}
      </Hero>
      {step === 3 ? (
        <Result>Retiro simulado por {money(amount)} · Cuenta personal</Result>
      ) : (
        <>
          <p>Retirar a mi cuenta</p>
          <Options
            items={["$5.000", "$10.000"]}
            value={amount / 5000 - 1}
            pick={(i) => set((i + 1) * 5000)}
          />
          <p>Te quedarían {money(30000 - amount)}</p>
          <Action onClick={() => next(3)}>Simular retiro</Action>
        </>
      )}
    </>
  );
}
function Geral(s: Steps) {
  const { step, next } = useSteps(s),
    [course, set] = useState(0),
    [lesson, open] = useState(0);
  const courses = ["Contenido para redes", "Marca personal"],
    lessons = course
      ? ["Tu diferencial", "Tu biografía"]
      : ["Una buena apertura", "Un cierre claro"];
  return (
    <>
      <Hero label="Geral ★ Escuela digital">
        {step ? courses[course] : "Aprendé a contar lo que hacés."}
      </Hero>
      {!step ? (
        <Options
          items={courses}
          pick={(i) => {
            set(i);
            next(1);
          }}
        />
      ) : step === 1 ? (
        <>
          <p>
            {course
              ? "Presentá tu experiencia en pocas palabras."
              : "Escribí un post que invite a conversar."}
          </p>
          <Action onClick={() => next(2)}>Ver programa</Action>
        </>
      ) : (
        <>
          <Options
            items={lessons}
            value={step === 3 ? lesson : -1}
            pick={(i) => {
              open(i);
              next(3);
            }}
          />
          {step === 3 && (
            <Result>
              {
                [
                  [
                    "Empezá con una pregunta que tu cliente ya se hace.",
                    "Cerrá con una sola acción. Invitá a responder con un ejemplo.",
                  ],
                  [
                    "Nombrá un problema que resolvés y para quién.",
                    "Combiná tu especialidad y un logro concreto en dos líneas.",
                  ],
                ][course][lesson]
              }
            </Result>
          )}
        </>
      )}
      {step > 0 && <button onClick={() => next(0)}>← Catálogo</button>}
    </>
  );
}
function Corrientes(s: Steps) {
  const { step, next } = useSteps(s),
    [place, set] = useState(0),
    [album, save] = useState<number[]>([]);
  const places = ["Puente General Belgrano", "Costanera", "Plaza 25 de Mayo"];
  return (
    <>
      <div className="city-map">
        {places.map((name, i) => (
          <button
            key={name}
            aria-label={name}
            aria-pressed={step > 0 && i === place}
            onClick={() => {
              set(i);
              next(1);
            }}
          >
            {i + 1}
          </button>
        ))}
      </div>
      {!step ? (
        <p>Plano ilustrativo · Elegí uno de los tres puntos.</p>
      ) : step === 3 ? (
        <Result>Mi álbum · {album.map((i) => places[i]).join(" • ")}</Result>
      ) : (
        <>
          <h2>{places[place]}</h2>
          <p>
            {
              [
                "El puente cruza el Paraná y conecta Corrientes con Chaco.",
                "Un paseo junto al río para ver caer el sol.",
                "El corazón del casco histórico de la ciudad.",
              ][place]
            }
          </p>
          {step === 1 ? (
            <Action
              onClick={() => {
                save([...new Set([...album, place])]);
                next(2);
              }}
            >
              Guardar en mi álbum
            </Action>
          ) : (
            <Action onClick={() => next(3)}>
              Abrir álbum ({album.length})
            </Action>
          )}
        </>
      )}
      <a
        className="original-map"
        href="https://corrientes-viva.vercel.app/"
        target="_blank"
        rel="noreferrer"
      >
        Mapa 3D original ↗
      </a>
    </>
  );
}
function Report({
  s,
  title,
  items,
}: {
  s: Steps;
  title: string;
  items: [string, string][];
}) {
  const [page, set] = useState(-1);
  return (
    <>
      <Hero label="Archivo · Recorrido documental">{title}</Hero>
      <Options
        items={items.map(([name], i) => "0" + (i + 1) + "   " + name)}
        value={page}
        pick={(i) => {
          set(i);
          s.mark(i);
        }}
      />
      {page < 0 ? (
        <p>Abrí cada sección para ver el alcance del proyecto.</p>
      ) : (
        <Result>{items[page][1]}</Result>
      )}
    </>
  );
}
function Ludela(s: Steps) {
  return (
    <Report
      s={s}
      title="Una actualización para iOS"
      items={[
        [
          "Encargo",
          "Proyecto freelance en Workana para actualizar una aplicación existente de Ludela BA.",
        ],
        [
          "Alcance",
          "Adaptación del proyecto de React Native para la versión de iOS. No se dispone de la interfaz original.",
        ],
        [
          "Entrega",
          "Publicación de la actualización para iPhone. El encargo figura como finalizado.",
        ],
      ]}
    />
  );
}
function Face(s: Steps) {
  return (
    <Report
      s={s}
      title="Dentro del prototipo"
      items={[
        [
          "lib/main.dart",
          "La pantalla de inicio conserva el contador de Flutter.",
        ],
        [
          "MobileFaceNet",
          "El archivo .tflite contiene un modelo de reconocimiento facial. Está incluido como recurso del proyecto.",
        ],
        [
          "Estado",
          "Falta integrar el modelo con la app. No hay captura, inferencia ni comparación de rostros funcionando.",
        ],
      ]}
    />
  );
}
function Daxes(s: Steps) {
  const { step, next } = useSteps(s);
  return (
    <>
      <Hero label="DAxes · Sandbox">
        {["Sin conexión", "Mis códigos", "Confirmación", "DX • 7402"][step]}
      </Hero>
      <p>
        {
          [
            "Usá una billetera de prueba para ver tus códigos.",
            "Cuenta de prueba · 0 códigos",
            "Tu billetera solicita autorización para crear un código. Esta firma es ficticia.",
            "Código de prueba creado. Ya figura en tu cuenta.",
          ][step]
        }
      </p>
      {step < 3 ? (
        <Action onClick={() => next(step + 1)}>
          {["Conectar cuenta", "Generar código", "Simular firma"][step]}
        </Action>
      ) : (
        <Result>Mis códigos · DX • 7402 ✓</Result>
      )}
    </>
  );
}
function Booking({ s, yoga }: { s: Steps; yoga: boolean }) {
  const { step, next } = useSteps(s),
    [kind, set] = useState(0),
    [slot, select] = useState(0);
  const names = yoga ? ["Vinyasa", "Hatha"] : ["Anticipada", "General"],
    options = yoga
      ? kind
        ? ["Martes · 16 h", "Jueves · 18 h"]
        : ["Lunes · 9 h", "Viernes · 19 h"]
      : ["1 entrada", "2 entradas", "3 entradas"];
  const total = yoga
    ? "Quedan " + (4 - Number(step === 3)) + " cupos"
    : money((slot + 1) * (kind ? 12000 : 8000));
  return (
    <>
      <Hero
        label={yoga ? "Estudio · Agenda semanal" : "Santa Ana · Corrientes"}
      >
        {yoga ? "Tu próxima práctica" : "Noche de Amicizia"}
      </Hero>
      {step === 3 ? (
        <Result>
          {yoga ? "Reserva confirmada" : "Muestra sin validez · #042"}
          <p>
            {names[kind]} · {options[slot]}
          </p>
          {total}
        </Result>
      ) : (
        <>
          <Options
            items={yoga ? names : ["Anticipada · $8.000", "General · $12.000"]}
            value={step ? kind : -1}
            pick={(i) => {
              set(i);
              next(1);
            }}
          />
          {step > 0 && (
            <Options
              items={options}
              value={step === 2 ? slot : -1}
              pick={(i) => {
                select(i);
                next(2);
              }}
            />
          )}
          {step === 2 && (
            <Action onClick={() => next(3)}>
              {yoga ? "Reservar" : "Emitir"} · {total}
            </Action>
          )}
        </>
      )}
    </>
  );
}
function Yoga(s: Steps) {
  return <Booking s={s} yoga />;
}
function Posta(s: Steps) {
  return <Booking s={s} yoga={false} />;
}
function Kantina(s: Steps) {
  const { step, next } = useSteps(s),
    [cart, set] = useState([0, 0, 0]);
  const names = ["Sándwich de campo", "Ensalada fresca", "Limonada"],
    prices = [5200, 4900, 1600];
  const total = money(cart.reduce((sum, n, i) => sum + n * prices[i], 0));
  return (
    <>
      <Hero label="Kantina · Para llevar">
        {step < 2
          ? "Menú del día"
          : step === 2
            ? "Tu carrito"
            : "¡Pedido recibido!"}
      </Hero>
      {step < 2 ? (
        <Options
          items={names.map(
            (name, i) =>
              "+ " + name + " · " + money(prices[i]) + " × " + cart[i],
          )}
          pick={(i) => {
            set(cart.map((n, k) => n + Number(i === k)));
            next(1);
          }}
        />
      ) : (
        <Result>
          {cart.map(
            (n, i) =>
              n > 0 && (
                <p key={i}>
                  {n} × {names[i]} · {money(n * prices[i])}
                </p>
              ),
          )}
          Total {total}
        </Result>
      )}
      {step === 1 && (
        <Action onClick={() => next(2)}>Ver carrito · {total}</Action>
      )}
      {step === 2 && (
        <>
          <Action onClick={() => next(3)}>Confirmar pedido</Action>
          <button
            onClick={() => {
              set([0, 0, 0]);
              next(0);
            }}
          >
            Vaciar carrito
          </button>
        </>
      )}
      {step === 3 && <p>Pedido de prueba #17 · Sin cargo</p>}
    </>
  );
}
function Mask(s: Steps) {
  const { step, next } = useSteps(s),
    [mask, set] = useState(0);
  return (
    <>
      <Hero label="Clasificación · Ejemplos fijos">
        {step === 3
          ? "😷  /  🙂"
          : step
            ? mask
              ? "🙂"
              : "😷"
            : "Elegí una escena"}
      </Hero>
      <Options
        items={["Escena A", "Escena B"]}
        value={step ? mask : -1}
        pick={(i) => {
          set(i);
          next(1);
        }}
      />
      {step === 1 && <Action onClick={() => next(2)}>Mostrar etiqueta</Action>}
      {step === 2 && (
        <>
          <Result>{mask ? "Sin barbijo" : "Con barbijo"}</Result>
          <Action onClick={() => next(3)}>Comparar escenas</Action>
        </>
      )}
      {step === 3 && (
        <Result>
          A · Con barbijo
          <br />B · Sin barbijo
        </Result>
      )}
      <p>Etiquetas de muestra. Cámara e inferencia desactivadas.</p>
    </>
  );
}
function Nequi(s: Steps) {
  const { step, next } = useSteps(s),
    [movement, set] = useState(0);
  const moves = [
    "Panadería   −$2.500",
    "Depósito   +$20.000",
    "Transporte   −$1.200",
  ];
  return (
    <>
      <Hero label="Violeta · Cuenta ficticia">
        {step ? "$48.300" : "$ ••••••"}
      </Hero>
      {step < 2 ? (
        <Action onClick={() => next(step + 1)}>
          {step ? "Ver movimientos" : "Mostrar saldo"}
        </Action>
      ) : (
        <>
          <Options
            items={moves}
            value={step === 3 ? movement : -1}
            pick={(i) => {
              set(i);
              next(3);
            }}
          />
          {step === 3 && (
            <Result>
              {moves[movement]}
              <p>{["Hoy · 10:32", "Ayer · 16:10", "Ayer · 12:05"][movement]}</p>
              Registro #{127 - movement} · Completado
            </Result>
          )}
        </>
      )}
      <p>Prototipo independiente · Solo lectura</p>
    </>
  );
}
function Uber(s: Steps) {
  const { step, next } = useSteps(s),
    [dest, set] = useState(0),
    names = ["Terminal", "Aeropuerto", "Costanera"];
  return (
    <>
      <Hero label="Pasajero · Viaje de ejemplo">
        {step ? "¿A dónde vas?" : "Viajá por la ciudad"}
      </Hero>
      {!step ? (
        <Action onClick={() => next(1)}>Entrar como invitado</Action>
      ) : (
        <>
          <p>● Origen · Plaza central</p>
          <Options
            items={names}
            value={step > 1 ? dest : -1}
            pick={(i) => {
              set(i);
              next(2);
            }}
          />
          {step === 2 && <Action onClick={() => next(3)}>Revisar ruta</Action>}
          {step === 3 && (
            <Result>
              Plaza central → {names[dest]}
              <p>
                {["5,2 km · 16 min", "12 km · 28 min", "2 km · 8 min"][dest]}
              </p>
              Ruta ilustrativa · Sin solicitud de auto
            </Result>
          )}
        </>
      )}
    </>
  );
}
function News(s: Steps) {
  const { step, next } = useSteps(s),
    [topic, set] = useState(0),
    [article, open] = useState(0);
  const stories = topic
    ? [
        [
          "Vuelve la maratón",
          "La carrera de diez kilómetros tendrá un circuito junto al río.",
        ],
        [
          "Final del torneo",
          "El club del centro logró el campeonato con un triple sobre la hora.",
        ],
      ]
    : [
        [
          "Un aula de robótica",
          "Alumnos de primaria armaron un robot que riega la huerta de la escuela.",
        ],
        [
          "Mapas abiertos",
          "Un equipo universitario publicó una guía interactiva de los parques de la ciudad.",
        ],
      ];
  return (
    <>
      <Hero label="Alan AI · Comandos de muestra">
        {step ? (topic ? "Deportes" : "Tecnología") : "¿Qué querés leer?"}
      </Hero>
      {step < 2 ? (
        <Options
          items={
            step
              ? stories.map(([name]) => name)
              : ["“Dame noticias de tecnología”", "“Mostrame deportes”"]
          }
          pick={(i) => {
            if (step) open(i);
            else set(i);
            next(step + 1);
          }}
        />
      ) : (
        <>
          <h2>{stories[article][0]}</h2>
          <p>{stories[article][1]}</p>
          <Action
            onClick={() => {
              open(1 - article);
              next(3);
            }}
          >
            “Siguiente noticia”
          </Action>
        </>
      )}
      {step > 0 && <button onClick={() => next(0)}>← Cambiar tema</button>}
      <p>Edición ficticia · Sin micrófono</p>
    </>
  );
}
function Swap(s: Steps) {
  const { step, next } = useSteps(s),
    [amount, set] = useState(0),
    [reverse, flip] = useState(false);
  const eth = [0.1, 0.25, 0.5],
    units = eth.map((n) => [n + " ETH", n * 2000 + " USDC"]),
    from = Number(reverse);
  return (
    <>
      <Hero label="Simulador · 1 ETH = 2000 USDC">
        {step === 3 ? "Cambio simulado" : "Intercambiar"}
      </Hero>
      {step < 2 && (
        <>
          <button
            onClick={() => {
              flip(!reverse);
              next(0);
            }}
          >
            ⇅ Invertir par
          </button>
          <Options
            items={units.map((pair) => pair[from])}
            value={step ? amount : -1}
            pick={(i) => {
              set(i);
              next(1);
            }}
          />
        </>
      )}
      {step > 0 && (
        <Result>
          {units[amount][from]} → {units[amount][1 - from]}
        </Result>
      )}
      {step > 0 && step < 3 && (
        <Action onClick={() => next(step + 1)}>
          {step === 1 ? "Revisar cambio" : "Simular intercambio"}
        </Action>
      )}
      <p>Precio fijo ficticio · Sin fondos reales</p>
    </>
  );
}
function Book(s: Steps) {
  const { step, next } = useSteps(s);
  return (
    <>
      <div className={"night page-" + step}>
        <span>{step > 1 ? "✦ ˚ ✧  ✴  ˚ ✦" : "·   ˚   ·"}</span>
        <b>{step === 3 ? "☀" : "☾"}</b>
        <strong>
          {
            [
              "La luna viajera",
              "Una noche, la luna perdió el camino.",
              "Las estrellas se encendieron para guiarla.",
              "Y al llegar a casa, despertó al sol.",
            ][step]
          }
        </strong>
      </div>
      {step < 3 && (
        <Action onClick={() => next(step + 1)}>
          {
            ["Abrir el libro", "Encender las estrellas", "Pasar la página"][
              step
            ]
          }
        </Action>
      )}
      <p>
        Cuento ilustrativo ·{" "}
        {step === 3 ? "Fin" : "Página " + (step + 1) + " / 4"}
      </p>
    </>
  );
}
function Race({ mark }: Steps) {
  const [lane, move] = useState(1),
    [tick, time] = useState(-1),
    [lost, crash] = useState(false);
  const barriers = [1, 0, 2],
    round = Math.floor(tick / 20),
    running = tick >= 0 && !lost && round < 3;
  const laneRef = useRef(1);
  useEffect(() => {
    if (!running) return;
    function key(e: KeyboardEvent) {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        steer(e.key === "ArrowLeft" ? -1 : 1);
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => {
      if (tick % 20 === 19 && laneRef.current === barriers[round]) crash(true);
      else {
        time(tick + 1);
        if (tick === 59) mark(2);
      }
    }, 135);
    return () => clearTimeout(timer);
  }, [tick, running]);
  function steer(d: number) {
    const target = Math.max(0, Math.min(2, lane + d));
    if (target !== lane) {
      laneRef.current = target;
      move(target);
      mark(1);
    }
  }
  return (
    <>
      <div className="track">
        {running && (
          <i
            style={{
              left: barriers[round] * 33.33 + 16.67 + "%",
              top: (tick % 20) * 4 + "%",
            }}
          >
            ▲
          </i>
        )}
        <b style={{ left: lane * 33.33 + 16.67 + "%" }}>3</b>
        {!running && (
          <strong>
            {lost ? "¡Choque!" : tick < 0 ? "En sus marcas" : "¡Meta!"}
          </strong>
        )}
      </div>
      <p>
        {(Math.max(tick, 0) * 135) / 1000} s · {Math.max(0, round)} / 3
        obstáculos
      </p>
      {running ? (
        <div className="steer">
          <button aria-label="Izquierda" onClick={() => steer(-1)}>
            ←
          </button>
          <button aria-label="Derecha" onClick={() => steer(1)}>
            →
          </button>
        </div>
      ) : (
        <Action
          onClick={() => {
            laneRef.current = 1;
            move(1);
            time(0);
            crash(false);
            mark(0);
          }}
        >
          {tick < 0 ? "Largar" : "Otra carrera"}
        </Action>
      )}
    </>
  );
}
