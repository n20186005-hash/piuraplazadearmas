export const slug = 'mapa-rutas-piura';

export const languages = [
  { lang: 'es', tag: 'es-PE', label: 'Español', prefix: '', og: 'es_PE' },
  { lang: 'en', tag: 'en', label: 'English', prefix: '/en', og: 'en_US' },
  { lang: 'zh', tag: 'zh-Hans', label: '简体中文', prefix: '/zh', og: 'zh_CN' },
] as const;

export type MapLanguage = (typeof languages)[number]['lang'];

export function mapPath(prefix: string) {
  return `${prefix}/${slug}/`;
}

export const sources: Record<string, string> = {
  "plaza": "https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=3163",
  "cathedral": "https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=361",
  "grau": "https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=362",
  "francisco": "https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=3153",
  "kurt": "https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=50",
  "water": "https://siar.regionpiura.gob.pe/documentos/repositorio/3010.pdf#page=31",
  "closures": "https://www.defensoria.gob.pe/piura-defensoria-del-pueblo-articula-acciones-con-la-pnp-el-ministerio-publico-e-indeci-para-salvaguardar-la-vida-de-la-poblacion-ante-el-cierre-de-puentes/",
  "vicus": "https://www.gob.pe/institucion/munipiura/noticias/1391192-estudiantes-piuranos-viven-experiencia-artistica",
  "cort": "https://www.gob.pe/institucion/munipiura/noticias/1348230-celebra-el-amor-con-la-feria-valentines-piuranos-en-el-parque-infantil",
  "nestor": "https://www.gob.pe/institucion/munipiura/noticias/1360007-parque-nestor-martos-el-corazon-gratuito-de-la-recreacion-y-la-cultura-en-piura",
  "catacaos": "https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=367",
  "narihuala": "https://museos.cultura.pe/museos/museo-de-sitio-de-narihual%C3%A1",
  "rural": "https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_Ficha=364",
  "weather": "https://www.senamhi.gob.pe/?localidad=0003&p=pronostico-detalle",
  "iperu": "https://turismofen.mincetur.gob.pe/turistas.html",
  "muni": "https://www.gob.pe/munipiura",
  "airport": "https://www.adp.com.pe/aeropuerto-de-piura",
  "samu": "https://www.gob.pe/institucion/regionpiura-diresa/noticias/1416839-samu-piura-recibio-4-mil-llamadas-en-lo-que-va-del-ano",
  "travel": "https://www.peru.travel/yourperfectperu/about-peru/travel-tips",
  "entry": "https://www.peru.travel/yourperfectperu/about-peru/entering-leaving-peru"
};

export const routes = [
  {
    id: "culture",
    color: "#9b3826",
    title: ["Patrimonio del centro","Historic centre","老城人文"],
    duration: ["1½–2 h · a pie","1½–2 hr · on foot","1.5–2 小时 · 步行"],
    note: [
      "Empieza en San Francisco y termina en la casa natal de Miguel Grau. Si hay misa, visita la fachada de la catedral y guarda tiempo para el museo. Confirma con el museo si vas en grupo.",
      "Start at San Francisco and finish at Miguel Grau’s birthplace. If Mass is under way, see the cathedral façade and save time for the museum. Check with the museum if visiting as a group.",
      "从圣弗朗西斯科教堂走到格劳故居。遇上弥撒就在外看主教座堂，把时间留给博物馆。团体到访请先联系馆方。",
    ],
    stops: [
      {
        id: 1,
        name: ["Iglesia San Francisco","San Francisco Church","圣弗朗西斯科教堂"],
        slug: "iglesia-san-francisco-piura",
        source: "francisco",
        point: [241,232],
        details: [
          "Inicio · 10–15 min por la mañana. Mira la fachada en jirón Lima; confirma con la parroquia si puedes entrar.",
          "Start · 10–15 min in the morning. See the façade on Jirón Lima and ask the parish about entry.",
          "起点 · 上午停留 10–15 分钟。先看利马街上的外立面，入内请向堂区确认。",
        ],
      },
      {
        id: 2,
        name: ["Catedral de Piura","Piura Cathedral","皮乌拉主教座堂"],
        slug: "catedral-de-piura",
        source: "cathedral",
        point: [217,262],
        details: [
          "A pie 4–8 min · 15–20 min. La fachada se ve desde la plaza; entra solo cuando haya acceso de visita.",
          "4–8 min on foot · 15–20 min. See the façade from the square and enter during visitor access.",
          "步行 4–8 分钟 · 停留 15–20 分钟。广场上可看外立面，开放参观时再入内。",
        ],
      },
      {
        id: 3,
        name: ["Plaza de Armas de Piura","Plaza de Armas, Piura","皮乌拉武器广场"],
        slug: "que-ver-plaza-de-armas-piura",
        source: "plaza",
        point: [220,291],
        details: [
          "Cruza desde la catedral por el paso habilitado · 20–25 min. Busca los tamarindos y La Pola temprano; espacio público de acceso libre.",
          "Use the marked crossing from the cathedral · 20–25 min. Look for the tamarind trees and La Pola early in the day. Free public square.",
          "从座堂经开放的人行横道到广场 · 停留 20–25 分钟。趁早看罗望子树和 La Pola 雕像。广场免费开放。",
        ],
      },
      {
        id: 4,
        name: ["Casa Museo Miguel Grau","Miguel Grau House Museum","米格尔·格劳故居博物馆"],
        slug: "casa-museo-miguel-grau-piura",
        source: "grau",
        point: [193,319],
        details: [
          "A pie 2–5 min · 30–40 min. Mejor antes del receso de mediodía. La ficha indica acceso libre con registro y visita de martes a domingo; confirma el día.",
          "2–5 min on foot · 30–40 min. Go before the midday break. The inventory lists free entry with sign-in, Tuesday to Sunday. Confirm before visiting.",
          "步行 2–5 分钟 · 停留 30–40 分钟。尽量在午间休息前到。名录列为周二至周日免费登记入馆，出发前确认。",
        ],
      },
    ],
  },
  {
    id: "ecology",
    color: "#246549",
    title: ["Bosque seco de Kurt Beer","Kurt Beer dry woodland","库尔特·贝尔干林"],
    duration: ["2–3 h · taxi de ida y vuelta","2–3 hr · taxi round trip","2–3 小时 · 出租车往返"],
    note: [
      "MINCETUR sitúa el parque a 7 km del centro y publica 08:00–16:00 como referencia. A las 08:00 hay menos calor. Compra el boleto del parque al llegar, confirma qué sectores abren y acuerda el regreso en taxi antes de entrar.",
      "MINCETUR puts the park 7 km from the centre and lists 08:00–16:00 as a reference. Go around opening for cooler conditions. Buy the park ticket at the gate, check which areas are open and agree on a return taxi before going in.",
      "旅游部名录记载公园距市中心 7 公里，参考开放时间 08:00–16:00。开园时较凉快。门口购票，入园前问清开放区和返程出租车。",
    ],
    stops: [
      {
        id: 5,
        name: ["Entrada del Parque Ecológico Kurt Beer","Kurt Beer Ecological Park entrance","库尔特·贝尔生态公园入口"],
        slug: null,
        source: "kurt",
        point: [84,375],
        details: [
          "Taxi desde el centro, 15–30 min · 10–15 min en el acceso. Ve a primera hora y pide al personal el circuito habilitado.",
          "15–30 min by taxi from downtown · 10–15 min at the entrance. Arrive early and ask staff which route is open.",
          "从市中心乘出租车 15–30 分钟 · 入口停留 10–15 分钟。一早到园，向工作人员问哪段步道开放。",
        ],
      },
      {
        id: 6,
        name: ["Bosque de algarrobos","Algarrobo woodland","角豆木林区"],
        slug: null,
        source: "kurt",
        point: [114,401],
        details: [
          "A pie dentro del parque, deja 5–15 min entre sectores · 30–45 min. Camina por los senderos habilitados en la mañana; acceso según el boleto y las indicaciones del parque.",
          "Allow 5–15 min between areas on foot · 30–45 min here. Walk the open woodland trails in the morning. Access depends on the park ticket and staff instructions.",
          "园内区间步行预留 5–15 分钟 · 停留 30–45 分钟。上午走开放步道，以公园门票和现场指引为准。",
        ],
      },
      {
        id: 7,
        name: ["Recinto de fauna del parque","Park wildlife enclosure","公园动物区"],
        slug: null,
        source: "kurt",
        point: [91,427],
        details: [
          "A pie, deja 5–15 min desde el bosque · 20–30 min antes del mediodía. Pregunta si el recinto está abierto con tu boleto y respeta las barreras.",
          "Allow 5–15 min on foot from the woodland · 20–30 min before noon. Ask whether the enclosure is open with your ticket and observe the barriers.",
          "从林区步行预留 5–15 分钟 · 午前停留 20–30 分钟。询问门票适用范围和动物区是否开放，遵守围栏指引。",
        ],
      },
    ],
  },
  {
    id: "river",
    color: "#215b91",
    title: ["Vistas del río Piura","Piura River views","皮乌拉河观景"],
    duration: ["45–75 min · a pie por el lado del centro","45–75 min · walk on the city-centre side","45–75 分钟 · 沿市中心一侧步行"],
    note: [
      "El agua de esta ruta es el río urbano de Piura. Hazla por aceras altas del lado del centro, sin cruzar los puentes ni bajar al cauce. Confirma accesos con el municipio. Si hay alerta, lluvia intensa, crecida o vías acordonadas, elige la ruta centro adentro y sigue las indicaciones oficiales.",
      "The water on this route is the urban Piura River. Stay on higher city-centre pavements, away from the channel and off the bridges. Confirm access with the municipality. During warnings, heavy rain, rising water or cordons, switch to the inland city route and follow official instructions.",
      "这条水景线沿皮乌拉市内河段。全程走市中心一侧较高的人行道，不上桥，也不下河槽。向市政府确认通行。若遇预警、暴雨、水位上涨或封控，改走老城内侧并听从官方指引。",
    ],
    stops: [
      {
        id: 8,
        name: ["Entorno del puente Sánchez Cerro","Sánchez Cerro Bridge vicinity","桑切斯塞罗桥附近"],
        slug: null,
        source: "closures",
        point: [288,193],
        details: [
          "Inicio · 5–10 min con luz y solo en calles abiertas. Usa el puente como referencia desde lejos y omite la parada si el acceso urbano está restringido.",
          "Start · 5–10 min in daylight on open streets only. Use the bridge as a distant landmark and skip this stop if street access is restricted.",
          "起点 · 白天在开放街道停留 5–10 分钟。只把桥作为远处地标，市区入口受限就跳过。",
        ],
      },
      {
        id: 9,
        name: ["Entorno del puente San Miguel","San Miguel Bridge vicinity","圣米格尔桥附近"],
        slug: null,
        source: "water",
        point: [281,291],
        details: [
          "A pie 8–15 min · 10–15 min. Busca una vista desde la acera urbana habilitada o sigue por calles interiores si no hay paso despejado.",
          "8–15 min on foot · 10–15 min. Look for a view from an open city pavement, or use inland streets if there is no clear path.",
          "步行 8–15 分钟 · 停留 10–15 分钟。从开放的市区人行道远看，若步道受阻就改走内侧街道。",
        ],
      },
      {
        id: 10,
        name: ["Entorno del puente Bolognesi","Bolognesi Bridge vicinity","博洛涅西桥附近"],
        slug: null,
        source: "water",
        point: [265,350],
        details: [
          "A pie 8–15 min · 5–10 min. Termina de día y vuelve al centro por calles abiertas; es una vista exterior sin boleto cuando hay acceso normal.",
          "8–15 min on foot · 5–10 min. Finish in daylight and return on open city streets. The outdoor view is free when access is open.",
          "步行 8–15 分钟 · 停留 5–10 分钟。白天走完，沿开放街道回市中心。正常开放时可免费在街上观景。",
        ],
      },
    ],
  },
  {
    id: "family",
    color: "#825184",
    title: ["Museo y parques con niños","Museum and parks with children","亲子博物馆与公园"],
    duration: ["2–3 h · caminata corta y taxi","2–3 hr · short walk and taxi","2–3 小时 · 短程步行与出租车"],
    note: [
      "Haz el museo al abrir, un parque a media mañana y deja Santa Ana como tramo flexible. Si hace demasiado calor, recorta al museo y la primera pausa. Consulta las fuentes del parque para eventos y piletas antes de prometerlas.",
      "Start at the museum when it opens, take a mid-morning park break and keep Santa Ana flexible. In strong heat, do the museum and the first break only. Check the official park information for events and fountain operation.",
      "开馆就先逛博物馆，上午在儿童公园休息，圣安娜一站视体力调整。太热时只走前两站。想赶活动或看喷泉，先查公园公告。",
    ],
    stops: [
      {
        id: 11,
        name: ["Museo Municipal Vicús","Vicús Municipal Museum","维库斯市立博物馆"],
        slug: "museo-municipal-vicus-piura",
        source: "vicus",
        point: [154,184],
        details: [
          "Inicio · 30–45 min por la mañana. En Sullana con Huánuco, elige una sala y confirma acceso y tarifa en el museo. El municipio publica atención de martes a domingo.",
          "Start · 30–45 min in the morning. At Sullana and Huánuco, choose one gallery and confirm entry and prices with the museum. The city lists Tuesday to Sunday opening.",
          "起点 · 上午停留 30–45 分钟。博物馆在苏亚纳大道与瓦努科街交会处。选一个展厅，向馆方确认入场和票价。市府列为周二至周日开放。",
        ],
      },
      {
        id: 12,
        name: ["Parque Infantil Miguel Cortés","Miguel Cortés Children’s Park","米格尔·科尔特斯儿童公园"],
        slug: null,
        source: "cort",
        point: [119,218],
        details: [
          "A pie 8–15 min · 20–30 min. Pausa junto a la avenida Grau antes de las horas más calientes; revisa los accesos si hay feria o actividad.",
          "8–15 min on foot · 20–30 min. Pause near Avenida Grau before peak heat and check access during fairs or events.",
          "步行 8–15 分钟 · 停留 20–30 分钟。炎热前在格劳大道旁休息。有市集或活动时先看开放入口。",
        ],
      },
      {
        id: 13,
        name: ["Parque Néstor Martos","Néstor Martos Park","内斯托尔·马托斯公园"],
        slug: null,
        source: "nestor",
        point: [68,167],
        details: [
          "Taxi 8–15 min · 30–45 min. El parque de Santa Ana tiene ingreso libre según el municipio; confirma la operación de las fuentes antes de ir por ellas.",
          "8–15 min by taxi · 30–45 min. The Santa Ana park has free admission according to the municipality. Check fountain operation if that is the main attraction for your group.",
          "乘出租车 8–15 分钟 · 停留 30–45 分钟。市政府说明圣安娜的公园免费入场，若专程看喷泉请先核实运行安排。",
        ],
      },
    ],
  },
  {
    id: "rural",
    color: "#88560c",
    title: ["Catacaos y el Bajo Piura","Catacaos and the Lower Piura valley","卡塔考斯与下皮乌拉河谷"],
    duration: ["4–5 h · transporte desde Piura y vuelta","4–5 hr · return trip from Piura","4–5 小时 · 从皮乌拉往返"],
    note: [
      "El inventario registra unos 12 km hasta Catacaos y otros 5 km hasta Narihualá. Cuenta la espera al cambiar de carro y confirma el transporte de vuelta antes de salir del pueblo. Si quieres ver trabajar a un artesano, conciértalo directamente con el taller.",
      "The inventory records about 12 km to Catacaos and another 5 km to Narihualá. Allow waiting time for the transfer and arrange return transport before leaving the village. If you want to see a craft demonstration, make arrangements directly with the workshop.",
      "旅游部名录记载，到卡塔考斯约 12 公里，再到纳里瓦拉约 5 公里。把换车等候算进去，离镇前问清返程。若想看工艺制作，直接与工作室约好。",
    ],
    stops: [
      {
        id: 14,
        name: ["Plaza de Armas de Catacaos","Catacaos main square","卡塔考斯主广场"],
        slug: null,
        source: "catacaos",
        point: [53,483],
        details: [
          "Combi o taxi desde Piura, calcula 25–45 min más espera · 15–20 min. Recorre de mañana la plaza pública y confirma el punto de recogida.",
          "25–45 min by minibus or taxi from Piura, plus waiting · 15–20 min. Walk around the public square in the morning and confirm where to get picked up.",
          "从皮乌拉乘小巴或出租车约 25–45 分钟，另算等候 · 停留 15–20 分钟。上午到公共广场，并确认返程上车点。",
        ],
      },
      {
        id: 15,
        name: ["Calle Comercio de Catacaos","Calle Comercio, Catacaos","卡塔考斯商业街"],
        slug: "calle-comercio-catacaos",
        source: "catacaos",
        point: [89,493],
        details: [
          "A pie 2–5 min · 40–60 min. Compara fibras, sombreros y filigrana a media mañana. La calle es de libre paso y cada tienda tiene su propio horario.",
          "2–5 min on foot · 40–60 min. Compare fibre work, hats and filigree in late morning. The street is free to walk and individual shops set their hours.",
          "步行 2–5 分钟 · 停留 40–60 分钟。上午稍晚去看编织、草帽与金银丝工艺。街道免费通行，店铺各自定营业时间。",
        ],
      },
      {
        id: 16,
        name: ["Museo de Sitio de Narihualá","Narihualá Site Museum","纳里瓦拉遗址博物馆"],
        slug: "museo-narihuala-catacaos",
        source: "narihuala",
        point: [60,551],
        details: [
          "Vehículo local, 10–20 min · 45–60 min. Cultura publica martes a domingo, 09:00–16:00 y S/ 5 para adultos. Ve antes del calor fuerte, comprueba qué sectores del complejo están abiertos y organiza el regreso.",
          "10–20 min by local vehicle · 45–60 min. The Ministry of Culture lists Tuesday–Sunday, 09:00–16:00, and S/ 5 for adults. Go before the strongest heat, check which areas are open and arrange the return ride.",
          "乘当地车辆 10–20 分钟 · 停留 45–60 分钟。文化部列周二至周日 09:00–16:00，成人票 S/ 5。趁较凉快时到，核实遗址开放区，再安排返程。",
        ],
      },
    ],
  },
];

type TravelTip = [heading: string, body: string, sourceKeys: string[]];

export const copy = {
  "es": {
    "lodging": {
      "title": "Dónde alojarte cerca de la Plaza de Armas",
      "visit": "La plaza se puede visitar por tu cuenta y el acceso es gratuito. Si te quedas a dormir, puedes consultar este alojamiento cercano.",
      "disclosure": "Enlace de afiliación. Trip.com gestiona la reserva del alojamiento. Si reservas por este enlace, podemos recibir una comisión.",
      "button": "Ver disponibilidad en Trip.com",
      "guide": "Comparar alojamientos cerca de la plaza"
    },
    "title": "Mapa turístico de Piura: 5 rutas desde la Plaza de Armas",
    "description": "Elige entre cinco rutas de Piura con mapa, tiempos y transporte. Planea el centro histórico, el río, Kurt Beer, parques y Catacaos.",
    "h1": "Piura en cinco rutas, desde la Plaza de Armas",
    "language": "Idiomas",
    "home": "Inicio",
    "homeHref": "/",
    "skip": "Saltar al mapa",
    "intro": "Elige un paseo según el tiempo, el calor y el transporte del que dispongas. El centro histórico y el río se recorren a pie. Para Kurt Beer y el Bajo Piura, organiza el vehículo de ida y vuelta. La ruta familiar combina museo y parques.",
    "map": "Mapa de las cinco rutas",
    "caption": "Esquema original orientado al norte, sin escala. Las líneas muestran el orden de las paradas. Dentro de Kurt Beer, sigue el circuito habilitado que te indique el personal.",
    "svg": "Esquema de rutas de Piura. El río está al este del centro, Kurt Beer al suroeste y Catacaos y Narihualá al sur.",
    "jump": "Ir a una ruta",
    "index": "Índice de paradas",
    "routeHeading": "Paradas, accesos y tiempos",
    "source": "Fuente oficial",
    "local": "Guía del lugar",
    "spanish": " (en español)",
    "advice": "Antes de salir",
    "faq": "Preguntas sobre el mapa de Piura",
    "privacy": "Privacidad y uso",
    "credits": "Fuentes y créditos del sitio",
    "oldMap": "Mapa de ubicación de la Plaza de Armas",
    "oldWalk": "Paseo corto por el centro histórico",
    "nearby": "Guías de Catacaos y Narihualá",
    "geo": [
      "N",
      "Piura",
      "Río Piura",
      "Kurt Beer",
      "Catacaos",
      "Narihualá"
    ],
    "imageAlt": "Jardines de la Plaza de Armas de Piura",
    "tips": [
      [
        "Lluvia, sombra y horas de museo",
        "Haz las caminatas temprano. SENAMHI señala más calor en febrero y marzo y un máximo mensual histórico de lluvia en marzo. Consulta el aviso del día. Si el río está alto o hay restricciones, elige un museo abierto y desplázate solo por vías habilitadas.",
        [
          "weather",
          "closures"
        ]
      ],
      [
        "Transporte, pago y regreso",
        "Para el centro, camina o usa un taxi formal. Consulta con el operador los servicios del aeropuerto de Piura. Confirma el punto de la combi a Catacaos antes de salir y reserva un taxi de retorno si vas a Kurt Beer. Lleva soles en billetes pequeños para transporte y taquillas, y descarga el mapa para consultarlo sin señal.",
        [
          "airport",
          "rural",
          "travel"
        ]
      ],
      [
        "Documentos, apertura y electricidad",
        "Comprueba requisitos de entrada según tu pasaporte. Guarda una copia del documento, el itinerario y tu seguro por separado. Consulta el horario oficial antes del viaje y avisa con antelación si vas en grupo. La red peruana es de 220 V; revisa la compatibilidad del cargador y el enchufe.",
        [
          "entry",
          "travel",
          "narihuala"
        ]
      ],
      [
        "Seguridad y respeto",
        "En caso de emergencia, llama al 105 (Policía), 116 (Bomberos) o 106 (SAMU Piura). iPerú ofrece orientación al viajero. Aléjate de cauces si llueve, sigue los cierres señalizados y pregunta antes de fotografiar dentro de templos o talleres.",
        [
          "iperu",
          "samu",
          "muni"
        ]
      ]
    ],
    "questions": [
      [
        "¿Qué ruta del mapa cabe en dos horas?",
        "El patrimonio del centro: Iglesia San Francisco, Catedral, Plaza de Armas y Casa Museo Grau. Si el museo está cerrado, dedica más tiempo al exterior y a la plaza."
      ],
      [
        "¿Puedo visitar Catacaos y Narihualá sin coche?",
        "Sí. Toma la combi a Catacaos y acuerda un vehículo local para Narihualá. El inventario publica unos 12 km y 5 km para ambos tramos. Confirma el regreso antes del segundo traslado."
      ],
      [
        "¿Qué hago si el río Piura está crecido o hay un puente cerrado?",
        "Evita la ruta del río si hay crecida, lluvia intensa o cierre del acceso previsto. Quédate en las calles interiores abiertas y elige patrimonio o un museo según su horario."
      ],
      [
        "¿Qué ruta conviene con niños y calor?",
        "Empieza en el Museo Vicús cuando abra y haz una pausa en el Parque Infantil Miguel Cortés. Continúa a Néstor Martos solo si el grupo tiene energía y las condiciones acompañan."
      ]
    ]
  },
  "en": {
    "lodging": {
      "title": "Where to stay near the Plaza de Armas",
      "visit": "You can visit the square on your own for free. If you are staying overnight, you can check this nearby hotel.",
      "disclosure": "Affiliate link. Trip.com handles the hotel booking. If you book through this link, we may earn a commission.",
      "button": "Check availability on Trip.com",
      "guide": "Compare places to stay near the square"
    },
    "title": "Piura travel map: 5 routes from the Plaza de Armas",
    "description": "Choose five Piura routes with a map, transport and timing tips. Explore downtown, the river, Kurt Beer, family parks and Catacaos.",
    "h1": "Five routes around Piura from the Plaza de Armas",
    "language": "Languages",
    "home": "Nearby guides",
    "homeHref": "/en/",
    "skip": "Skip to the map",
    "intro": "Pick a route based on your available time, the heat and how you want to get around. Walk the historic centre and river area, plan return transport for Kurt Beer and the Lower Piura valley, or combine a museum and parks with children.",
    "map": "Map of all five routes",
    "caption": "Original north-up schematic, not to scale. Lines show the order of stops. At Kurt Beer, follow the open paths indicated by park staff.",
    "svg": "Piura route diagram. The river lies east of downtown, Kurt Beer is southwest, and Catacaos and Narihualá are south.",
    "jump": "Go to a route",
    "index": "Stop index",
    "routeHeading": "Stops, access and timing",
    "source": "Official source",
    "local": "Place guide",
    "spanish": " (in Spanish)",
    "advice": "Before you go",
    "faq": "Piura travel map FAQ",
    "privacy": "Privacy and use",
    "credits": "Site sources and credits",
    "oldMap": "Plaza de Armas location map",
    "oldWalk": "Short historic centre walk",
    "nearby": "Catacaos and Narihualá guides",
    "geo": [
      "N",
      "Piura",
      "Piura River",
      "Kurt Beer",
      "Catacaos",
      "Narihualá"
    ],
    "imageAlt": "Gardens at Piura’s Plaza de Armas",
    "tips": [
      [
        "Rain, shade and museum hours",
        "Walk early. SENAMHI identifies February and March as the hottest months and March as the historical monthly rainfall peak. Check the current bulletin. If water is high or access is restricted, choose an open museum and stay on open city streets.",
        [
          "weather",
          "closures"
        ]
      ],
      [
        "Transport, payment and the return trip",
        "Walk or use a licensed taxi downtown. Check services with the Piura airport operator. Confirm the minibus pickup point for Catacaos and arrange a return taxi for Kurt Beer. Bring small sol notes for rides and ticket desks, and save the map before losing mobile coverage.",
        [
          "airport",
          "rural",
          "travel"
        ]
      ],
      [
        "Documents, opening and power",
        "Check entry requirements for your passport. Keep a separate copy of your ID, itinerary and insurance. Verify opening before travelling and ask ahead if visiting with a group. Peru uses 220 V power. Check your charger rating and plug before packing.",
        [
          "entry",
          "travel",
          "narihuala"
        ]
      ],
      [
        "Safety and local etiquette",
        "For emergencies call 105 (police), 116 (fire) or 106 (SAMU Piura). iPerú provides visitor assistance. Keep clear of channels during rain, respect cordons and ask before taking photographs inside churches or workshops.",
        [
          "iperu",
          "samu",
          "muni"
        ]
      ]
    ],
    "questions": [
      [
        "Which route fits into two hours?",
        "The historic centre takes in San Francisco Church, the cathedral, Plaza de Armas and Miguel Grau House Museum. If the museum is closed, spend more time on the buildings’ exteriors and the square."
      ],
      [
        "Can I get to Catacaos and Narihualá without a car?",
        "Yes. Take a minibus to Catacaos and arrange local transport to Narihualá. The inventory lists approximately 12 km and 5 km for the two legs. Confirm how you will get back before the second transfer."
      ],
      [
        "What if the Piura River runs high or a bridge closes?",
        "Skip the river route if water is high, rain is heavy or your planned access is closed. Stay on open inland streets and choose the heritage walk or an open museum."
      ],
      [
        "What works with children in hot weather?",
        "Start at Vicús Museum when it opens, then pause at Miguel Cortés Children’s Park. Continue to Néstor Martos only if the children have energy and conditions suit."
      ]
    ]
  },
  "zh": {
    "lodging": {
      "title": "武器广场附近住宿",
      "visit": "广场免费开放，可以自行游览。如果计划留宿，可查看这家邻近酒店。",
      "disclosure": "此为联盟推广链接。酒店预订由 Trip.com 处理。通过此链接预订，我们可能获得佣金。",
      "button": "在 Trip.com 查看酒店空房",
      "guide": "比较广场附近的住宿"
    },
    "title": "皮乌拉旅游地图｜从武器广场出发的五条路线",
    "description": "用皮乌拉旅游地图挑选五条路线，查看老城、河景、干林、亲子公园和卡塔考斯的交通、参观时间与开放资讯。",
    "h1": "从皮乌拉武器广场出发的五条旅行路线",
    "language": "语言",
    "home": "周边指南",
    "homeHref": "/zh/",
    "skip": "跳到地图",
    "intro": "按空闲时间、天气和交通条件选路线。老城和市区河景可以步行。库尔特·贝尔公园和下皮乌拉河谷要安排往返车辆。带孩子出行可选一座博物馆和两处公园。",
    "map": "五主题路线地图",
    "caption": "原创北向示意图，未按比例绘制。连线表示到访顺序。库尔特·贝尔公园内请按工作人员指引走开放步道。",
    "svg": "皮乌拉路线示意。皮乌拉河在老城东侧，库尔特·贝尔公园在西南，卡塔考斯和纳里瓦拉在南面。",
    "jump": "跳到路线",
    "index": "点位索引",
    "routeHeading": "停留、开放与接驳",
    "source": "官方资料",
    "local": "景点指南",
    "spanish": "（西班牙语）",
    "advice": "出发前准备",
    "faq": "皮乌拉旅游地图常见问题",
    "privacy": "隐私与使用说明",
    "credits": "原站资料与署名",
    "oldMap": "武器广场位置地图",
    "oldWalk": "老城短程步行路线",
    "nearby": "卡塔考斯与纳里瓦拉指南",
    "geo": [
      "北",
      "皮乌拉",
      "皮乌拉河",
      "库尔特·贝尔",
      "卡塔考斯",
      "纳里瓦拉"
    ],
    "imageAlt": "皮乌拉武器广场的花园",
    "tips": [
      [
        "天气、遮阳和开放",
        "步行尽量放在早上。秘鲁气象局资料显示，2–3 月最热，3 月历年月降雨量最高。出门前看当日预警。河水上涨或通行受限时，改去当天开放的博物馆。",
        [
          "weather",
          "closures"
        ]
      ],
      [
        "交通、付款和返程",
        "市中心可步行或搭正规出租车。机场服务请向皮乌拉机场运营方确认。去卡塔考斯前问清小巴站点，去库尔特·贝尔公园先安排回程车。带些小面额索尔付车费和门票，并提前离线保存地图。",
        [
          "airport",
          "rural",
          "travel"
        ]
      ],
      [
        "证件、场馆和用电",
        "按护照签发地确认入境要求，另存证件、行程和保险副本。出发前核实开馆时间，团体先联系馆方。秘鲁供电为 220 伏，出门前检查充电器额定电压和插头。",
        [
          "entry",
          "travel",
          "narihuala"
        ]
      ],
      [
        "紧急情况和当地礼仪",
        "报警 105，消防 116，皮乌拉医疗急救 106。旅行咨询可联系 iPerú。下雨时远离河槽，遵守封控。教堂或工艺坊内拍照前先征得同意。",
        [
          "iperu",
          "samu",
          "muni"
        ]
      ]
    ],
    "questions": [
      [
        "只有两小时，地图上该走哪一条？",
        "走老城人文线，依次看圣弗朗西斯科教堂、主教座堂、武器广场和格劳故居博物馆。博物馆闭馆时，把时间留给建筑外观和广场。"
      ],
      [
        "没车能去卡塔考斯和纳里瓦拉吗？",
        "可以。先搭小巴到卡塔考斯，再找当地车辆去纳里瓦拉。旅游部名录记录两段约 12 公里和 5 公里，换车前先确定返程。"
      ],
      [
        "皮乌拉河涨水或桥梁关闭怎么办？",
        "如遇涨水、暴雨或计划经过的入口封闭，取消河景线。在开放的老城内侧街道活动，按开放时间改走人文线或参观博物馆。"
      ],
      [
        "天热时带孩子怎么安排？",
        "维库斯博物馆开馆后先看展，再到米格尔·科尔特斯儿童公园休息。孩子还有体力且天气合适时，再去内斯托尔·马托斯公园。"
      ]
    ]
  }
} satisfies Record<MapLanguage, { tips: TravelTip[] } & Record<string, unknown>>;
