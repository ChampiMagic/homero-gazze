// Reemplazá estos ejemplos con tus datos antes de publicar.
export const perfil = {
  nombre: 'Homero',
  mail: 'hola@example.com',
  bio: 'Me gusta hacer cosas que se puedan recorrer, escuchar o tocar. Diseño identidades y sitios web. Cuando salgo a caminar, llevo una cámara.',
  mesa: 'De cada proyecto guardo algo. Una entrada, un llavero, un casete. Esta mesa es mi forma de contar la historia que hay detrás de cada uno.'
}

export const destacados = 5
export const proyectos = [
  {
    id: 'sur', nombre: 'Sur', tipo: 'Identidad discográfica', objeto: 'Casete naranja',
    intro: 'Un disco para escuchar en la ruta.',
    historia: 'Diseñé la edición en casete de un álbum grabado durante un viaje al sur. Usé las etiquetas escritas a mano de las primeras maquetas para la tapa. Al desplegarla aparece un mapa con el lugar donde nació cada tema.',
    rol: 'Dirección de arte y packaging'
  },
  {
    id: 'cumbre', nombre: 'Cumbre', tipo: 'App de senderismo', objeto: 'Parche bordado',
    intro: 'Elegir un sendero antes de perder la señal.',
    historia: 'Diseñé una guía de caminatas que deja guardar recorridos sin conexión. Reuní el desnivel, la duración y el acceso en una sola vista para comparar rutas. El parche nació del ícono que marca las cimas alcanzadas.',
    rol: 'Diseño de producto y prototipado'
  },
  {
    id: 'ruido', nombre: 'Ruido', tipo: 'Festival de música', objeto: 'Entrada de papel',
    intro: 'Tres escenarios y una sola entrada.',
    historia: 'Para un festival independiente diseñé una grilla de horarios que entra en el dorso del ticket. El color de cada escenario se repite en la web y en los carteles del predio para que sea fácil encontrar la próxima banda.',
    rol: 'Identidad visual y diseño web'
  },
  {
    id: 'onda', nombre: 'Onda', tipo: 'Radio en línea', objeto: 'Llavero rojo',
    intro: 'Una radio que se lleva en el bolsillo.',
    historia: 'Armé un reproductor web que sigue sonando mientras recorrés el archivo de programas. La estrella roja identifica la transmisión en vivo. La convertimos en un llavero para quienes pasaron por el estudio.',
    rol: 'Diseño de interfaz y desarrollo'
  },
  {
    id: 'fotos', nombre: 'Siesta', tipo: 'Serie fotográfica', objeto: 'Copias fotográficas',
    intro: 'Fachadas de verano a las tres de la tarde.',
    historia: 'Volví a caminar las mismas cuadras durante un mes, siempre a la misma hora. Buscaba el momento en que las sombras de las palmeras se mezclaban con las líneas de los edificios. Elegí doce fotos y las imprimí como postales.',
    rol: 'Fotografía y edición'
  },
  {
    id:'pixel', nombre:'Pixel', tipo:'Juegos web', objeto:'Disquete violeta',
    intro:'Un juego que entra en un disquete.',
    historia:'Me puse un límite de 1,44 MB para crear un juego de plataformas en el navegador. Dibujé los niveles con las mismas dieciséis piezas y armé los sonidos con ondas simples. Al final quedó lugar para un editor de mapas.',
    rol:'Ilustración y desarrollo'
  },
  {
    id:'vuelta', nombre:'Vuelta', tipo:'Ciclismo urbano', objeto:'Parche de bicicleta',
    intro:'Volver en bici por calles tranquilas.',
    historia:'Armé un mapa de recorridos sugeridos por ciclistas del barrio. En cada cruce marqué la superficie, la iluminación y dónde hay lugar para atar la bici. El parche identifica a los talleres que colaboraron.',
    rol:'Investigación y diseño de producto'
  },
  {
    id:'delta', nombre:'Delta', tipo:'Atlas interactivo', objeto:'Mapa plegado',
    intro:'El curso del río, año por año.',
    historia:'Superpuse mapas históricos para mostrar cómo se movieron las islas del delta. Una línea de tiempo permite seguir la costa sin cambiar el encuadre. Del primer prototipo en papel quedó este mapa de bolsillo.',
    rol:'Cartografía y desarrollo web'
  },
  {
    id:'patio', nombre:'Patio', tipo:'Guía botánica', objeto:'Pin esmaltado de cactus',
    intro:'Qué plantar junto a esa ventana.',
    historia:'Diseñé un catálogo para un vivero que empieza por las horas de sol que recibe tu casa. Las fichas usan dibujos a escala para mostrar cuánto puede crecer cada planta. El cactus de la portada terminó convertido en un pin.',
    rol:'Ilustración y diseño de interfaz'
  },
  {
    id:'fuego', nombre:'Fuego', tipo:'Identidad visual', objeto:'Caja de fósforos',
    intro:'Una marca del tamaño de un fósforo.',
    historia:'El primer encargo de una parrilla de barrio fue una caja de fósforos. Dibujé la llama para que se pudiera imprimir a dos tintas y después llevé esas mismas formas a la carta, al mantel y al cartel de la esquina.',
    rol:'Dirección de arte y packaging'
  },
  {
    id:'luz', nombre:'Luz', tipo:'Diario fotográfico', objeto:'Rollo de película',
    intro:'Treinta y seis fotos antes de revelar.',
    historia:'Hice un diario para anotar con qué luz, apertura y velocidad saqué cada foto. Cuando llegan los negativos escaneados, la app empareja cada toma con sus notas y genera una hoja de contactos para imprimir.',
    rol:'Diseño y desarrollo de aplicación'
  },
  {
    id:'aire', nombre:'Aire', tipo:'Arte postal', objeto:'Estampilla rosa',
    intro:'Una postal que viaja con las aves.',
    historia:'Para un intercambio de cartas ilustré seis aves migratorias. Cada estampilla enlaza dos ciudades de la ruta de esa especie. El archivo web reúne las postales por lugar de llegada.',
    rol:'Ilustración y diseño editorial'
  },
  {
    id:'eco', nombre:'Eco', tipo:'Archivo sonoro', objeto:'Disco compacto',
    intro:'Escuchar una ciudad con los ojos cerrados.',
    historia:'Grabé colectivos, persianas y pájaros a distintas horas. Construí un archivo en el que podés mezclar dos lugares y escuchar qué pasa cuando el amanecer del parque se cruza con el cierre del mercado.',
    rol:'Grabación y programación de audio'
  },
  {
    id:'club', nombre:'Club', tipo:'Fanzine deportivo', objeto:'Revista de fútbol',
    intro:'El partido contado desde la tribuna.',
    historia:'Reuní relatos, fotos y entradas que guardaban los socios de un club de barrio. Diseñé un fanzine de dos tintas con una tapa desplegable que se convierte en el fixture de la temporada.',
    rol:'Edición y diseño gráfico'
  },
  {
    id:'soda', nombre:'Soda', tipo:'Diseño de envases', objeto:'Tapita de gaseosa',
    intro:'Reconocer el sabor desde arriba.',
    historia:'En una heladera llena de botellas solo se ven las tapas. Dibujé una fruta para cada sabor y probé la serie metida en hielo. La ilustración del limón fue la primera que reconocieron todos.',
    rol:'Identidad e ilustración'
  }
]
