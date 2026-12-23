/**
 * Traducciones ES/EN de la web Atebiz.
 *
 * Los textos originales siguen en ./i18n-legacy.js (Velocidad, Contacto,
 * cookies, etc.). Aquí se sobrescriben solo las secciones que cambian con el
 * rediseño y se añade la familia Atebiz completa: Atebiz Reporting, Atebiz Data y
 * Atebiz Management.
 */
import { TRANSLATIONS as LEGACY } from "./i18n-legacy";
import { HOME } from "./i18n-home";

export const PRODUCT_LINKS = {
  "next-reporting": { web: "https://nextreporting.atebiz.com/", app: "https://nextreport.atebiz.com/" },
  "next-data": { web: "https://nextdata.atebiz.com/", app: "https://nextdwh.atebiz.com/next" },
  "atebiz-planning": { web: null },
  "next-management": { web: null },
  "atebiz-ifrs": { web: null },
};

/* ------------------------------------------------------------------ ES */

const esProducts = [
  {
    key: "next-data",
    name: "Atebiz Data",
    status: "Disponible",
    category: "Gestión de datos financieros y operativos",
    audience: "Equipos de finanzas, operaciones y datos",
    headline: "Cada sistema, cada sociedad, un solo dato.",
    desc:
      "Lee tus ERPs y tus sistemas operativos, guarda una historia limpia de cada registro y entrega datos listos para analizar, reportar y consolidar: cuadrados, conciliados y trazables. En tu propia nube.",
    features: ["Bronze, silver y gold en tu nube", "Conectores de solo lectura", "Mapeos propuestos con IA"],
    cta: "Ver Atebiz Data",
  },
  {
    key: "next-reporting",
    name: "Atebiz Reporting",
    status: "Disponible",
    category: "Análisis y reporting",
    audience: "Dirección financiera y de operaciones",
    headline: "El cierre del grupo, en horas y no en días.",
    desc:
      "Toma los datos ya preparados, los cuadra, los pasa a la divisa del grupo y los convierte en informes, KPIs y presentaciones para dirección, financieros y operativos. Sin un Excel de por medio.",
    features: ["Del consolidado al asiento", "Tipos de cambio del BCE, solos", "Presentaciones listas para el consejo"],
    cta: "Ver Atebiz Reporting",
  },
  {
    key: "atebiz-planning",
    name: "Atebiz Planning",
    status: "Demo bajo petición",
    category: "Planificación financiera · FP&A",
    audience: "Dirección financiera, control de gestión y FP&A",
    headline: "Presupuesto, forecast y escenarios sobre el dato real.",
    desc:
      "Construye el presupuesto y el forecast del grupo sobre los datos reales de Atebiz Data, por sociedad, departamento y proyecto. Compara escenarios y sigue cada desviación mes a mes, sin consolidar hojas de cálculo.",
    features: ["Presupuesto y forecast rolling por sociedad", "Escenarios y modelos por drivers", "Real contra presupuesto, cada mes"],
    cta: "Pide una demo",
  },
  {
    key: "next-management",
    name: "Atebiz Management",
    status: "Demo bajo petición",
    category: "Gestión de firmas de servicios",
    audience: "Consultoras y firmas de servicios",
    headline: "Cada oportunidad, proyecto y cliente. En un solo sitio.",
    desc:
      "Ventas, entrega, facturación y customer success en un solo espacio de trabajo, para firmas que venden el tiempo de su gente. Un registro por cliente, del primer contacto a la próxima renovación.",
    features: ["Embudos de venta y propuestas con IA", "Días reservados que llegan a Outlook", "Facturación por periodo, con cortes"],
    cta: "Pide una demo",
  },
  {
    key: "atebiz-ifrs",
    name: "Atebiz IFRS",
    status: "Demo bajo petición",
    category: "Normas contables IFRS 15, 16 y 18",
    audience: "Dirección financiera, contabilidad y auditoría",
    headline: "IFRS 15, 16 y 18, calculadas y trazables.",
    desc:
      "Calcula el reconocimiento de ingresos (IFRS 15), los arrendamientos (IFRS 16) y la nueva presentación de resultados (IFRS 18) con tus propios datos. Cada asiento queda trazado hasta su contrato y listo para el auditor.",
    features: ["IFRS 15: obligaciones de desempeño y calendario de ingresos", "IFRS 16: derecho de uso, pasivo y cuadro de amortización", "IFRS 18: categorías de resultados y medidas de la dirección"],
    cta: "Pide una demo",
  },
];

const es = {
  ...LEGACY.es,
  home: HOME.es,
  navbar: {
    ...LEGACY.es.navbar,
    tema: "Cambiar tema",
    hablar: "Hablar con el equipo",
    entrar: "Entrar",
    demo: "Pide demo",
    entrarTitle: "Accede a tu producto",
    prueba: "Prueba de Atebiz Reporting",
    pruebaSub: "Empieza sin compromiso",
    appSub: { "next-reporting": "Informes y KPIs del grupo", "next-data": "Login de Atebiz Data" },
  },
  hero: {
    badge: "Atebiz",
    pill2: "La solución financiera completa, de principio a fin",
    title1: "Your success,",
    titleHighlight: "our business.",
    lead: "Software para equipos que no quieren depender de hojas de cálculo rotas.",
    desc:
      "Atebiz es una compañía de gestión de datos financieros y operativos. La familia Atebiz conecta tus sistemas, prepara los datos y los pone en manos de quien los analiza, los reporta y opera con ellos.",
    verProductos: "Ver productos",
    hablarEquipo: "Hablar con el equipo",
    note: "Te respondemos en menos de 24 h. Sin compromiso.",
    stats: LEGACY.es.hero.stats,
    panel: {
      title: "Familia Atebiz",
      tag: "en producción",
      erps: "Tus ERPs",
      erpsSub: "Business Central · SQL",
      board: "Dirección y consejo",
      boardSub: "Informes · KPIs · .pptx",
      firm: "Tu firma de servicios",
      firmSub: "Ventas · entrega · facturación",
      nd: "Apuntes limpios y comprobados",
      nr: "Ingresos del grupo · YTD",
      nm: "Días vendidos / entregados",
    },
  },
  ecosystem: {
    tag: "La familia Atebiz",
    title: "La solución financiera completa, de principio a fin.",
    desc:
      "Cada producto resuelve una parte del ciclo del dato: gestionar los datos financieros y operativos, analizarlos y reportarlos, planificar el negocio, llevar la operación de las firmas que venden horas y cumplir las normas IFRS. Todos comparten diseño, seguridad y equipo.",
    products: esProducts,
    flowTitle: "Cómo encajan",
    flow:
      "Atebiz Data conecta tus ERPs y sistemas operativos y prepara los datos. Konsolidator consolida la parte financiera del grupo. Atebiz Reporting los analiza y los reporta para dirección. Atebiz Planning hace el presupuesto y el forecast sobre ese mismo dato. Atebiz Management lleva la operación de las firmas de servicios, del primer contacto a la factura. Atebiz IFRS calcula IFRS 15, 16 y 18.",
    verDetalle: "Ver en detalle",
    paraQuien: "Para",
  },
  showcase: {
    tag: "En acción",
    title1: "Así se ve la",
    titleHighlight: "gestión de datos",
    title2: "en marcha.",
    desc:
      "Desde el reporte ejecutivo hasta el control de auditoría, así es lo que Atebiz pone en manos de tu equipo.",
    items: LEGACY.es.showcase.items,
    example: "Ejemplo",
  },
  cta: {
    ...LEGACY.es.cta,
    pillars: [
      LEGACY.es.cta.pillars[0],
      { title: "Un solo ecosistema", desc: "Datos, reporting y gestión con el mismo diseño, la misma seguridad y el mismo equipo detrás." },
      LEGACY.es.cta.pillars[2],
    ],
  },
  about: {
    ...LEGACY.es.about,
    title1: "Construimos la infraestructura de los",
    titleHighlight: "datos financieros y operativos",
    title2: "de tu empresa.",
    p1:
      "Atebiz nació en Valencia de una convicción simple: los datos de una empresa, financieros y operativos, no deberían estar dispersos ni ser opacos. Desde aquellos primeros días hemos crecido hasta establecer nuestras oficinas principales en Madrid, donde hoy coordinamos operaciones a nivel internacional.",
    p3:
      "No somos un único producto: somos una compañía de gestión de datos que desarrolla la familia Atebiz (datos, reporting, planificación, gestión e IFRS) bajo la misma marca, el mismo diseño y la misma exigencia.",
    ofrecemosDesc:
      "Una solución financiera completa, de principio a fin: conectamos los datos de tu empresa, los consolidamos, los reportamos y planificamos sobre ellos. Cinco productos: datos, reporting, planificación, gestión e IFRS, con la misma filosofía de velocidad y claridad.",
    highlights: [
      LEGACY.es.about.highlights[0],
      LEGACY.es.about.highlights[1],
      LEGACY.es.about.highlights[2],
      { title: "+30 años de experiencia", desc: "Un equipo directivo con más de tres décadas en finanzas, datos y operaciones." },
    ],
    productLine: esProducts.map((p) => ({ name: p.name, status: p.status, desc: p.desc })),
    verFicha: "Ver ficha",
  },
  velocity: {
    ...LEGACY.es.velocity,
    ctaDesc: "Atebiz Reporting fue el primer producto de la familia Atebiz y ya cierra meses de grupos enteros. Atebiz Data y Atebiz Management siguen el mismo camino.",
  },
  productsPage: {
    tag: "Productos",
    title: "La familia Atebiz,",
    rotate: ["por dentro.", "Atebiz Data.", "Atebiz Reporting.", "Atebiz Planning.", "Atebiz Management.", "Atebiz IFRS."],
    desc:
      "La solución financiera completa, de principio a fin: datos, consolidación, reporting, planificación (FP&A), operación y normas IFRS. Cinco productos con el mismo diseño, la misma seguridad y el mismo equipo detrás.",
    jump: "Ir a",
    demo: "Pide una demo",
    web: "Ver la web del producto",
    app: "Entrar al producto",
    more: "Ficha completa",
    detail: {
      "next-reporting": {
        blocksTitle: "Las tres preguntas de cada cierre",
        blocks: [
          { title: "Cómo vamos", desc: "Ingresos, EBITDA, EBIT y resultado contra el mes anterior o el año pasado. Del grupo, de un holding o de una sociedad." },
          { title: "Qué no cuadra", desc: "La sociedad que no ha cargado, el archivo repetido, el debe que no casa con el haber o la cuenta sin mapear. Antes de que llegue al informe." },
          { title: "De dónde sale", desc: "Toca cualquier importe y baja a la cuenta local y al asiento: fecha, número, concepto, contraparte y dimensiones." },
        ],
        listTitle: "Lo que pasa en cada carga",
        list: [
          "Una sola versión vigente por sociedad, escenario y mes: volver a cargar sustituye, nunca suma.",
          "Debe y haber cuadran por sociedad, con avisos de meses que faltan y archivos repetidos.",
          "Tipos de cambio del BCE: cierre para el balance, medio y medio acumulado para resultados.",
          "Queda registrado quién cargó, cuándo, desde qué archivo y con qué resultado.",
        ],
        chipsTitle: "Por dónde entran los datos",
        chips: ["Atebiz Data", "Konsolidator", "Excel o CSV", "API", "Data Warehouse"],
        plans: "Tres planes, Base, Pro y Enterprise, según de dónde entren tus datos. Los informes son los mismos en todos.",
      },
      "next-data": {
        blocksTitle: "Tres capas. Ningún dato se pierde por el camino.",
        flow: [
          { title: "Bronze · Tal como lo dio el ERP", desc: "Guarda exactamente lo que entregó cada ERP, con la fecha de cada carga. Cualquier cifra pasada se puede reconstruir." },
          { title: "Silver · Limpio y comprobado", desc: "Tipos, duplicados, debe igual a haber, cada fila contada. Lo que no encaja se aparta con su motivo; nunca se borra en silencio." },
          { title: "Gold · Con las reglas de tu empresa", desc: "Mapeo de sociedades, plan de cuentas, dimensiones operativas, contraparte y divisa. Konsolidator, Atebiz Reporting, Atebiz IFRS y cualquier BI leen de gold." },
        ],
        listTitle: "Por qué un warehouse",
        list: [
          "El cierre deja de empezar exportando balances de cada ERP a mano.",
          "Las diferencias intercompañía aparecen antes, entre ERPs, hasta el asiento.",
          "La historia no se pierde cuando el ERP purga o sobrescribe.",
          "La IA propone mapeos y explica descuadres; nada entra sin que una persona lo confirme.",
        ],
        chipsTitle: "Conectores",
        chips: ["Business Central", "PostgreSQL", "Supabase", "Otras bases SQL"],
        chipsMore: ["SAP Business One", "Sage", "Odoo", "a3ERP", "Holded", "NetSuite"],
        chipsMoreLabel: "En el catálogo",
        plans: "El warehouse vive en el proyecto de nube de tu empresa, Google Cloud o Microsoft Fabric, en la UE por defecto.",
      },
      "next-management": {
        problem:
          "En una firma de servicios el mismo cliente se teclea cuatro veces: en el CRM cuando es una oportunidad, en una hoja de cálculo cuando pasa a proyecto, en el fichero de horas cada semana y otra vez en la factura. Nadie ve la foto completa, y el dinero se escapa por los huecos.",
        blocksTitle: "Un cliente recorre toda la firma sin volver a teclearse",
        flow: [
          { title: "Contacto y empresa", desc: "Se capturan, se importan o se recortan desde LinkedIn." },
          { title: "Oportunidad", desc: "Avanza por el embudo de ventas propio de la firma, con su probabilidad y su previsión." },
          { title: "Propuesta", desc: "Se genera desde el catálogo de productos y la plantilla de la firma, con ayuda de IA en el texto." },
          { title: "Traspaso", desc: "La oportunidad ganada se convierte en cliente, productos y proyectos, con los días que se vendieron." },
          { title: "Entrega", desc: "Los consultores reservan sus días en el calendario y aparecen en su Outlook." },
          { title: "Facturación", desc: "Se construye con esos días por periodo, con fechas de corte y ajustes." },
          { title: "Customer success", desc: "Sigue la salud de la cuenta, renovaciones, ventas adicionales y tickets de soporte." },
        ],
        listTitle: "Lo que incluye",
        list: [
          "Embudos de venta configurables, previsión y propuestas con ayuda de IA.",
          "Traspaso de venta a entrega con los días y productos vendidos.",
          "Reserva de tiempo sincronizada con Outlook y Teams.",
          "Facturación por periodo, con cortes y ajustes.",
          "Mostrador de tickets compartido, alimentado por tu buzón de soporte.",
          "Customer success: salud, renovaciones y ventas adicionales.",
          "Niveles de seguridad y acceso a páginas por departamento.",
          "Alojado en la UE, Microsoft 365 con mínimo privilegio.",
        ],
        chipsTitle: "Módulos",
        chips: ["Inicio", "Contactos y empresas", "Ventas", "Marketing", "Clientes", "Customer success", "Proyectos", "Calendario", "Tickets y tareas", "Dirección", "Configuración"],
        chipsMoreLabel: "Funciona con",
        chipsMore: ["Calendario de Outlook", "Correo de Outlook", "Teams", "LinkedIn", "Excel y CSV", "IA"],
        plans: "Sustituye el mosaico habitual de CRM, hojas de cálculo para horas y facturación, buzón compartido y calendario.",
      },
      "atebiz-planning": {
        problem:
          "El presupuesto se monta en decenas de hojas de cálculo que van y vienen por correo. Cuando por fin cuadra, el real ya ha cambiado, y cada revisión del forecast vuelve a empezar de cero.",
        blocksTitle: "Del plan al real, en un mismo sitio",
        flow: [
          { title: "Presupuesto · Por sociedad y responsable", desc: "Cada responsable introduce su parte por departamento, proyecto o cuenta, con su flujo de aprobación. El grupo se consolida solo, en su divisa." },
          { title: "Forecast · Siempre al día", desc: "Un forecast rolling que parte del último mes cerrado: los meses que pasan se sustituyen por el real y los que quedan se reestiman." },
          { title: "Escenarios · Qué pasa si", desc: "Modelos por drivers (precio, volumen, plantilla, tipo de cambio) para comparar el escenario base, el optimista y el pesimista en segundos." },
        ],
        listTitle: "Lo que incluye",
        list: [
          "Real contra presupuesto y forecast, por sociedad, cuenta y dimensión.",
          "Cuenta de resultados, balance y tesorería proyectados y enlazados.",
          "Versiones del presupuesto con historial: quién cambió qué y cuándo.",
          "Comentarios de las desviaciones listos para el comité de dirección.",
        ],
        chipsTitle: "Planifica",
        chips: ["Presupuesto", "Forecast rolling", "Escenarios", "Plantilla", "Tesorería"],
        plans: "Se alimenta del real de Atebiz Data y entrega el presupuesto y el forecast a Atebiz Reporting.",
      },
      "atebiz-ifrs": {
        problem:
          "Cada contrato de venta y cada arrendamiento se calcula hoy en hojas de cálculo que solo entiende quien las hizo. Al cierre hay que rehacerlas, cuadrarlas con contabilidad y explicárselas al auditor. Y con la IFRS 18, obligatoria desde 2027, cambia además cómo se presenta la cuenta de resultados.",
        blocksTitle: "Tres normas, un mismo motor",
        flow: [
          { title: "IFRS 15 · Ingresos de contratos con clientes", desc: "Identifica las obligaciones de desempeño, reparte el precio del contrato y reconoce el ingreso en un momento o a lo largo del tiempo. Activos y pasivos del contrato, siempre al día." },
          { title: "IFRS 16 · Arrendamientos", desc: "Derecho de uso y pasivo por arrendamiento desde cada contrato, con su cuadro de amortización e intereses. Las modificaciones y reestimaciones se recalculan solas." },
          { title: "IFRS 18 · Presentación e información a revelar", desc: "Clasifica la cuenta de resultados en explotación, inversión y financiación, calcula los nuevos subtotales y documenta las medidas de rendimiento definidas por la dirección." },
        ],
        listTitle: "Lo que incluye",
        list: [
          "Asientos generados automáticamente y enviados a tu ERP o a Atebiz Data.",
          "Cada cifra trazada hasta el contrato, la cláusula y el cálculo que la forman.",
          "Información a revelar y notas preparadas para las cuentas anuales.",
          "Pista de auditoría completa: quién cambió qué, cuándo y por qué.",
        ],
        chipsTitle: "Normas cubiertas",
        chips: ["IFRS 15", "IFRS 16", "IFRS 18"],
        plans: "Se alimenta de Atebiz Data y entrega sus asientos a tu ERP y a Atebiz Reporting.",
      },
    },
  },
  footer: {
    ...LEGACY.es.footer,
    tagline: "La solución financiera completa, de principio a fin. Del sistema de origen a la decisión, sin un Excel de por medio.",
    columns: [
      {
        title: "Productos",
        links: [
          { label: "Atebiz Data", to: "/productos#next-data" },
          { label: "Atebiz Reporting", to: "/productos#next-reporting" },
          { label: "Atebiz Planning", to: "/productos#atebiz-planning" },
          { label: "Atebiz Management", to: "/productos#next-management" },
          { label: "Atebiz IFRS", to: "/productos#atebiz-ifrs" },
          { label: "Velocidad", to: "/velocidad" },
        ],
      },
      {
        title: "Empresa",
        links: [
          { label: "Sobre nosotros", to: "/empresa" },
          { label: "Contacto", to: "/contacto" },
          { label: "Precios", to: "/contacto" },
        ],
      },
      LEGACY.es.footer.columns[2],
    ],
  },
};

/* ------------------------------------------------------------------ EN */

const enProducts = [
  {
    key: "next-data",
    name: "Atebiz Data",
    status: "Available",
    category: "Financial and operational data management",
    audience: "Finance, operations and data teams",
    headline: "Every system, every company, one source of data.",
    desc:
      "It reads your ERPs and operational systems, keeps a clean history of every record and delivers data ready to analyse, report and consolidate: balanced, reconciled and traceable. In your own cloud.",
    features: ["Bronze, silver and gold in your cloud", "Read-only connectors", "AI-proposed mappings"],
    cta: "See Atebiz Data",
  },
  {
    key: "next-reporting",
    name: "Atebiz Reporting",
    status: "Available",
    category: "Analytics and reporting",
    audience: "Finance and operations leaders",
    headline: "Close the group in hours, not days.",
    desc:
      "It takes the prepared data, balances it, converts it to the group currency and turns it into reports, KPIs and management presentations, financial and operational. No spreadsheet in between.",
    features: ["From consolidated figure to journal entry", "ECB exchange rates, automatically", "Board-ready presentations"],
    cta: "See Atebiz Reporting",
  },
  {
    key: "atebiz-planning",
    name: "Atebiz Planning",
    status: "Demo on request",
    category: "Financial planning · FP&A",
    audience: "Finance leaders, management control and FP&A",
    headline: "Budget, forecast and scenarios on real data.",
    desc:
      "Build the group's budget and forecast on the actuals from Atebiz Data, by company, department and project. Compare scenarios and track every variance month by month, without consolidating spreadsheets.",
    features: ["Budget and rolling forecast by company", "Scenarios and driver-based models", "Actual vs budget, every month"],
    cta: "Book a demo",
  },
  {
    key: "next-management",
    name: "Atebiz Management",
    status: "Demo on request",
    category: "Services firm operations",
    audience: "Consultancies and services firms",
    headline: "Every deal, project and client. One place.",
    desc:
      "Sales, delivery, billing and customer success in one workspace, built for firms that sell their people's time. One record per client, from the first contact to the next renewal.",
    features: ["Sales pipelines and AI-assisted proposals", "Booked days that land in Outlook", "Billing per period, with cut-offs"],
    cta: "Book a demo",
  },
  {
    key: "atebiz-ifrs",
    name: "Atebiz IFRS",
    status: "Demo on request",
    category: "IFRS 15, 16 and 18 accounting",
    audience: "Finance leaders, accounting and audit",
    headline: "IFRS 15, 16 and 18, calculated and traceable.",
    desc:
      "It calculates revenue recognition (IFRS 15), leases (IFRS 16) and the new income statement presentation (IFRS 18) from your own data. Every journal entry is traced back to its contract and ready for the auditor.",
    features: ["IFRS 15: performance obligations and revenue schedule", "IFRS 16: right-of-use asset, liability and amortisation schedule", "IFRS 18: income statement categories and management-defined measures"],
    cta: "Book a demo",
  },
];

const en = {
  ...LEGACY.en,
  home: HOME.en,
  navbar: {
    ...LEGACY.en.navbar,
    tema: "Toggle theme",
    hablar: "Talk to our team",
    entrar: "Sign in",
    demo: "Book a demo",
    entrarTitle: "Go to your product",
    prueba: "Atebiz Reporting trial",
    pruebaSub: "Start with no commitment",
    appSub: { "next-reporting": "Group reports and KPIs", "next-data": "Atebiz Data sign-in" },
  },
  hero: {
    badge: "Atebiz",
    pill2: "The complete financial solution, end to end",
    title1: "Your success,",
    titleHighlight: "our business.",
    lead: "Software for teams that no longer want to depend on broken spreadsheets.",
    desc:
      "Atebiz is a financial and operational data management company. The Atebiz family connects your systems, prepares the data and puts it in the hands of the people who analyse it, report on it and run the business with it.",
    verProductos: "See products",
    hablarEquipo: "Talk to our team",
    note: "We reply in under 24 h. No commitment.",
    stats: LEGACY.en.hero.stats,
    panel: {
      title: "The Atebiz family",
      tag: "in production",
      erps: "Your ERPs",
      erpsSub: "Business Central · SQL",
      board: "Management and board",
      boardSub: "Reports · KPIs · .pptx",
      firm: "Your services firm",
      firmSub: "Sales · delivery · billing",
      nd: "Clean, checked entries",
      nr: "Group revenue · YTD",
      nm: "Days sold / delivered",
    },
  },
  ecosystem: {
    tag: "The Atebiz family",
    title: "The complete financial solution, end to end.",
    desc:
      "Each product covers part of the data cycle: managing financial and operational data, analysing and reporting on it, planning the business, running firms that sell hours, and complying with IFRS. All share design, security and team.",
    products: enProducts,
    flowTitle: "How they fit",
    flow:
      "Atebiz Data connects your ERPs and operational systems and prepares the data. Konsolidator consolidates the group's financials. Atebiz Reporting analyses and reports on it for management. Atebiz Planning builds the budget and forecast on that same data. Atebiz Management runs services firms, from the first contact to the invoice. Atebiz IFRS calculates IFRS 15, 16 and 18.",
    verDetalle: "See in detail",
    paraQuien: "For",
  },
  showcase: {
    tag: "In action",
    title1: "This is what",
    titleHighlight: "data management",
    title2: "in motion looks like.",
    desc: "From executive reports to audit control, this is what Atebiz puts in your team's hands.",
    items: LEGACY.en.showcase.items,
    example: "Example",
  },
  cta: {
    ...LEGACY.en.cta,
    pillars: [
      LEGACY.en.cta.pillars[0],
      { title: "One single ecosystem", desc: "Data, reporting and management with the same design, the same security and the same team behind them." },
      LEGACY.en.cta.pillars[2],
    ],
  },
  about: {
    ...LEGACY.en.about,
    title1: "We build the infrastructure for your company's",
    titleHighlight: "financial and operational data",
    title2: ".",
    p1:
      "Atebiz was born in Valencia from a simple conviction: a company's data, financial and operational, should never be scattered or opaque. Since those early days we have grown to establish our headquarters in Madrid, where we now coordinate international operations.",
    p3:
      "We are not a single product: we are a data management company building the Atebiz family (data, reporting and management) under the same brand, the same design and the same standards.",
    ofrecemosDesc:
      "A complete financial solution, end to end: we connect your company's data, consolidate it, report on it and plan with it. Five products: data, reporting, planning, management and IFRS, sharing the same philosophy of speed and clarity.",
    highlights: [
      LEGACY.en.about.highlights[0],
      LEGACY.en.about.highlights[1],
      LEGACY.en.about.highlights[2],
      { title: "+30 years of experience", desc: "A management team with more than three decades in finance, data and operations." },
    ],
    productLine: enProducts.map((p) => ({ name: p.name, status: p.status, desc: p.desc })),
    verFicha: "See product",
  },
  velocity: {
    ...LEGACY.en.velocity,
    ctaDesc: "Atebiz Reporting was the first product in the Atebiz family and already closes whole groups' months. Atebiz Data and Atebiz Management follow the same path.",
  },
  productsPage: {
    tag: "Products",
    title: "The Atebiz family,",
    rotate: ["inside.", "Atebiz Data.", "Atebiz Reporting.", "Atebiz Planning.", "Atebiz Management.", "Atebiz IFRS."],
    desc:
      "The complete financial solution, end to end: data, consolidation, reporting, planning (FP&A), operations and IFRS. Five products with the same design, the same security and the same team behind them.",
    jump: "Jump to",
    demo: "Book a demo",
    web: "Visit the product site",
    app: "Open the product",
    more: "Full details",
    detail: {
      "next-reporting": {
        blocksTitle: "The three questions of every close",
        blocks: [
          { title: "How are we doing", desc: "Revenue, EBITDA, EBIT and net result against last month or last year. For the group, a holding or a single company." },
          { title: "What doesn't add up", desc: "The company that hasn't loaded, the duplicated file, the debit that doesn't match the credit, the unmapped account. Before it reaches the report." },
          { title: "Where it comes from", desc: "Click any amount and drill down to the local account and the journal entry: date, number, description, counterparty and dimensions." },
        ],
        listTitle: "What happens on every load",
        list: [
          "One current version per company, scenario and month: reloading replaces, never adds.",
          "Debits and credits balance per company, with alerts for missing months and duplicated files.",
          "ECB exchange rates: closing for the balance sheet, average and cumulative average for P&L.",
          "Who loaded, when, from which file and with what result is all recorded.",
        ],
        chipsTitle: "Where the data comes in",
        chips: ["Atebiz Data", "Konsolidator", "Excel or CSV", "API", "Data Warehouse"],
        plans: "Three plans, Base, Pro and Enterprise, depending on where your data comes from. The reports are the same in all of them.",
      },
      "next-data": {
        blocksTitle: "Three layers. No data lost along the way.",
        flow: [
          { title: "Bronze · As the ERP delivered it", desc: "Stores exactly what each ERP delivered, with the date of every load. Any past figure can be rebuilt." },
          { title: "Silver · Clean and checked", desc: "Types, duplicates, debits equal credits, every row counted. What doesn't fit is set aside with its reason; nothing is silently deleted." },
          { title: "Gold · With your company's rules", desc: "Company mapping, chart of accounts, operational dimensions, counterparty and currency. Konsolidator, Atebiz Reporting, Atebiz IFRS and any BI read from gold." },
        ],
        listTitle: "Why a warehouse",
        list: [
          "The close no longer starts by exporting balances from every ERP by hand.",
          "Intercompany differences show up earlier, across ERPs, down to the entry.",
          "History isn't lost when the ERP purges or overwrites.",
          "AI proposes mappings and explains mismatches; nothing goes in without a person confirming it.",
        ],
        chipsTitle: "Connectors",
        chips: ["Business Central", "PostgreSQL", "Supabase", "Other SQL databases"],
        chipsMore: ["SAP Business One", "Sage", "Odoo", "a3ERP", "Holded", "NetSuite"],
        chipsMoreLabel: "In the catalogue",
        plans: "The warehouse lives in your company's own cloud project, Google Cloud or Microsoft Fabric, in the EU by default.",
      },
      "next-management": {
        problem:
          "In a services firm the same client is typed in four times: in the CRM when it is a deal, in a spreadsheet when it becomes a project, in the hours file every week, and again on the invoice. Nobody sees the whole picture, and money leaks in the gaps.",
        blocksTitle: "One client goes through the whole firm without being retyped",
        flow: [
          { title: "Contact and company", desc: "Captured, imported or clipped from LinkedIn." },
          { title: "Deal", desc: "Moves through the firm's own sales pipeline, with its probability and forecast." },
          { title: "Proposal", desc: "Generated from the product catalogue and the firm's template, with AI help on the text." },
          { title: "Handover", desc: "The won deal becomes a client, its products and its projects, with the days that were sold." },
          { title: "Delivery", desc: "Consultants book their days in the calendar, and they land in their Outlook." },
          { title: "Billing", desc: "Built from those days per period, with cut-off dates and adjustments." },
          { title: "Customer success", desc: "Follows the account's health, renewals, upsells and support tickets." },
        ],
        listTitle: "What's included",
        list: [
          "Configurable sales pipelines, forecast and AI-assisted proposals.",
          "Handover from sale to delivery with the days and products sold.",
          "Time booking synced with Outlook and Teams.",
          "Billing per period, with cut-offs and adjustments.",
          "Shared ticket desk fed by your support mailbox.",
          "Customer success: health, renewals and upsells.",
          "Security levels and page access per department.",
          "Hosted in the EU, Microsoft 365 with least privilege.",
        ],
        chipsTitle: "Modules",
        chips: ["Home", "Contacts & Companies", "Sales", "Marketing", "Clients", "Customer success", "Projects", "Calendar", "Tickets & Tasks", "Management", "Settings"],
        chipsMoreLabel: "Works with",
        chipsMore: ["Outlook calendar", "Outlook e-mail", "Teams", "LinkedIn", "Excel and CSV", "AI"],
        plans: "It replaces the usual patchwork of a CRM, spreadsheets for hours and billing, a shared inbox and a calendar.",
      },
      "atebiz-planning": {
        problem:
          "The budget is built in dozens of spreadsheets passed back and forth by e-mail. By the time it finally adds up, the actuals have already changed, and every forecast review starts again from scratch.",
        blocksTitle: "From plan to actual, in one place",
        flow: [
          { title: "Budget · By company and owner", desc: "Each owner enters their part by department, project or account, with its approval flow. The group consolidates on its own, in its currency." },
          { title: "Forecast · Always up to date", desc: "A rolling forecast that starts from the last closed month: past months are replaced by actuals and the rest are re-estimated." },
          { title: "Scenarios · What if", desc: "Driver-based models (price, volume, headcount, exchange rate) to compare base, upside and downside scenarios in seconds." },
        ],
        listTitle: "What's included",
        list: [
          "Actual vs budget and forecast, by company, account and dimension.",
          "Projected income statement, balance sheet and cash flow, all linked.",
          "Budget versions with history: who changed what and when.",
          "Variance comments ready for the management committee.",
        ],
        chipsTitle: "Plan",
        chips: ["Budget", "Rolling forecast", "Scenarios", "Headcount", "Cash"],
        plans: "It is fed by actuals from Atebiz Data and delivers the budget and forecast to Atebiz Reporting.",
      },
      "atebiz-ifrs": {
        problem:
          "Today every sales contract and every lease is calculated in spreadsheets only their author understands. At each close they have to be rebuilt, reconciled with the ledger and explained to the auditor. And with IFRS 18, mandatory from 2027, the way the income statement is presented changes too.",
        blocksTitle: "Three standards, one engine",
        flow: [
          { title: "IFRS 15 · Revenue from contracts with customers", desc: "It identifies performance obligations, allocates the transaction price and recognises revenue at a point in time or over time. Contract assets and liabilities, always up to date." },
          { title: "IFRS 16 · Leases", desc: "Right-of-use asset and lease liability from every contract, with its amortisation and interest schedule. Modifications and remeasurements are recalculated automatically." },
          { title: "IFRS 18 · Presentation and disclosure", desc: "It classifies the income statement into operating, investing and financing, calculates the new subtotals and documents management-defined performance measures." },
        ],
        listTitle: "What's included",
        list: [
          "Journal entries generated automatically and sent to your ERP or to Atebiz Data.",
          "Every figure traced back to the contract, clause and calculation behind it.",
          "Disclosures and notes prepared for the annual accounts.",
          "A full audit trail: who changed what, when and why.",
        ],
        chipsTitle: "Standards covered",
        chips: ["IFRS 15", "IFRS 16", "IFRS 18"],
        plans: "It is fed by Atebiz Data and delivers its journal entries to your ERP and Atebiz Reporting.",
      },
    },
  },
  footer: {
    ...LEGACY.en.footer,
    tagline: "The complete financial solution, end to end. From source system to decision, with no spreadsheets in between.",
    columns: [
      {
        title: "Products",
        links: [
          { label: "Atebiz Data", to: "/productos#next-data" },
          { label: "Atebiz Reporting", to: "/productos#next-reporting" },
          { label: "Atebiz Planning", to: "/productos#atebiz-planning" },
          { label: "Atebiz Management", to: "/productos#next-management" },
          { label: "Atebiz IFRS", to: "/productos#atebiz-ifrs" },
          { label: "Speed", to: "/velocidad" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About us", to: "/empresa" },
          { label: "Contact", to: "/contacto" },
          { label: "Pricing", to: "/contacto" },
        ],
      },
      LEGACY.en.footer.columns[2],
    ],
  },
};

export const TRANSLATIONS = { es, en };
