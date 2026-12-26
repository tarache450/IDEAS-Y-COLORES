export type ServiceSlug =
  | 'pintura'
  | 'pintura-sherwin-williams'
  | 'impresion'
  | 'carpinteria'
  | 'plomeria'
  | 'resinas'
  | 'instalaciones';

export interface SeoServiceHighlight {
  title: string;
  desc: string;
}

export interface SeoServiceFaq {
  q: string;
  a: string;
}

export interface SeoServiceRoute {
  id: ServiceSlug;
  number: string;
  name: string;
  shortTitle: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  heroSubtitle: string;
  directAnswer: string;
  primaryQuestion: string;
  targetAudience: string;
  ctaText: string;
  imagePath: string;
  imageUrl: string;
  imageAlt: string;
  relatedIds: ServiceSlug[];
  technicalHighlights: SeoServiceHighlight[];
  faqs: SeoServiceFaq[];
}

export const SITE_BASE_URL = 'https://ideasycoloresgt.site';

export const HOME_SEO_META = {
  title: 'Pintura y Multi-Servicios en Guatemala | Ideas & Colores',
  description:
    'Multi-Servicios en Guatemala: pintura Airless, impermeabilización, epóxicos, carpintería, rotulación y plomería. Visita sin costo, garantía y FEL.',
  canonical: `${SITE_BASE_URL}/`,
  ogImage: `${SITE_BASE_URL}/og-image.jpg`,
};

export const SEO_SERVICE_ROUTES: Record<ServiceSlug, SeoServiceRoute> = {
  pintura: {
    id: 'pintura',
    number: '01',
    name: 'Pintura y Recubrimientos',
    shortTitle: 'Pintura & Recubrimientos',
    seoTitle: 'Pintura Airless e Impermeabilización | Ideas & Colores',
    metaDescription:
      'Servicio de pintura Airless, sellado de fachadas e impermeabilización de losas en Guatemala y Km 21.5. Cotización en 24h y garantía por escrito.',
    h1: 'Pintura Airless e Impermeabilización en Guatemala',
    heroSubtitle:
      'Suministro y aplicación profesional con equipos Airless de alta precisión, tratamiento de humedad, sellado elastomérico de losas y recubrimientos industriales.',
    directAnswer:
      'En Ideas & Colores Multi-Servicios ejecutamos pintura arquitectónica e industrial con sistema Airless en Guatemala, impermeabilización elasto-fibratada de techos y losas e hidrolavado a alta presión en Carretera a El Salvador, Ciudad de Guatemala y Antigua Guatemala. Atención 100% a domicilio y en obra (sin sede presencial) con visita diagnóstica sin costo, cotización desglosada en menos de 24 horas hábiles, Factura FEL SAT y garantía formal por escrito.',
    primaryQuestion:
      '¿Cómo pintar o impermeabilizar mi residencia, comercio o bodega en Guatemala sin humedad ni atrasos?',
    targetAudience:
      'Propietarios de residencias en condominios, administradores de edificios, colegios y gerentes de planta en Carretera a El Salvador y Ciudad de Guatemala.',
    ctaText: 'Cotizar pintura y aplicación',
    imagePath: 'services/servicio-pintura-interiores-v2.webp',
    imageUrl: `${SITE_BASE_URL}/services/servicio-pintura-interiores-v2.webp`,
    imageAlt:
      'Servicio de pintura profesional Airless residencial y comercial en Guatemala por Ideas & Colores',
    relatedIds: ['resinas', 'carpinteria', 'instalaciones'],
    technicalHighlights: [
      {
        title: 'Preparación Profunda de Sustratos',
        desc: 'Lijado técnico, escarificado de pintura suelta, tratamiento fungicida/antihongos, resane de microfisuras con masilla elástica y sellador alcalino.',
      },
      {
        title: 'Sistema Airless y Rodillo Profesional',
        desc: 'Acabado uniforme tipo fábrica en interiores, fachadas de gran altura y naves comerciales, reduciendo tiempos de ejecución hasta en un 40%.',
      },
      {
        title: 'Impermeabilización de Losas y Terrazas',
        desc: 'Sistemas elasto-fibratados con malla de refuerzo y poliuretanos termorreflejantes para eliminar filtraciones en temporada de invierno.',
      },
    ],
    faqs: [
      {
        q: '¿Qué marcas de pintura utilizan en los proyectos?',
        a: 'Trabajamos con líneas certificadas de Sherwin-Williams, Paleta, Corona, Lanco y Sika, seleccionando la formulación exacta según el tráfico, humedad y exposición solar de tu superficie.',
      },
      {
        q: '¿Cubren muebles, pisos y ventanería antes de pintar?',
        a: 'Sí. El enmascarado con cinta de precisión y plástico de alta densidad en pisos, zócalos, lámparas y mobiliario es obligatorio antes de abrir cualquier cubeta.',
      },
      {
        q: '¿Cuánto tiempo dura la garantía por escrito en pintura e impermeabilización?',
        a: 'Entregamos certificado de garantía formal por escrito que respalda tanto la adherencia y mano de obra como la durabilidad del fabricante según la línea aplicada.',
      },
    ],
  },
  'pintura-sherwin-williams': {
    id: 'pintura-sherwin-williams',
    number: 'SW',
    name: 'Pintura Sherwin-Williams a Domicilio',
    shortTitle: 'Sherwin-Williams a Domicilio',
    seoTitle: 'Pintura Sherwin-Williams a Domicilio | Ideas & Colores',
    metaDescription:
      'Pide pintura Sherwin-Williams por galón o cubeta a domicilio en Guatemala y Carretera a El Salvador. Entonado por código, pago POS y Factura FEL.',
    h1: 'Pintura Sherwin-Williams a Domicilio en Guatemala',
    heroSubtitle:
      'Asesoría técnica, igualación de tonos por código y despacho a domicilio de galones y cubetas Sherwin-Williams originales en Carretera a El Salvador y Ciudad de Guatemala.',
    directAnswer:
      'En Ideas & Colores suministramos y entregamos a domicilio pintura Sherwin-Williams original en presentaciones de galón (1 gal) y cubeta (5 gal) —incluyendo líneas arquitectónicas lavables, fachadas 100% acrílicas, selladores Loxon, esmaltes y recubrimientos industriales— en Carretera a El Salvador (Km 21.5 Fraijanes), Ciudad de Guatemala (Zonas 10, 14, 15, 16), Mixco y Villa Nueva. Puedes pedir solo la pintura puesta en tu obra con cobro POS/transferencia y factura FEL SAT, o contratar el servicio llave en mano con aplicación Airless garantizada.',
    primaryQuestion:
      '¿Dónde pedir pintura Sherwin-Williams a domicilio en Guatemala con asesoría técnica?',
    targetAudience:
      'Propietarios de residencias, arquitectos, contratistas, colegios y empresas en Carretera a El Salvador y Ciudad de Guatemala que buscan pintura Sherwin-Williams puesta en obra.',
    ctaText: 'Cotizar pintura Sherwin-Williams',
    imagePath: 'services/pintura-sherwin-williams-entrega.webp',
    imageUrl: `${SITE_BASE_URL}/services/pintura-sherwin-williams-entrega.webp`,
    imageAlt:
      'Suministro y entrega a domicilio de pintura Sherwin-Williams en Guatemala por Ideas & Colores',
    relatedIds: ['pintura', 'resinas', 'carpinteria'],
    technicalHighlights: [
      {
        title: 'Suministro por Galón y Cubeta (5 Galones)',
        desc: 'Líneas interiores lavables (SuperPaint, Duration, ProMar), exteriores UV (A-100, Loxon) y selladores alcalinos.',
      },
      {
        title: 'Tonos Preparados por Código y Asesoría en Sitio',
        desc: 'Solicita tu código exacto (ej. SW 7008 Alabaster o SW 7029 Agreeable Gray) o agenda muestrario físico en proyectos integrales.',
      },
      {
        title: 'Entrega en Ruta + POS y Factura FEL SAT',
        desc: 'Despacho directo a residencias, condominios y obras en Carretera a El Salvador, Fraijanes y Ciudad de Guatemala sin perder tiempo en tráfico.',
      },
    ],
    faqs: [
      {
        q: '¿Puedo pedir únicamente las cubetas o galones de pintura Sherwin-Williams sin contratar aplicación?',
        a: 'Sí. Atendemos pedidos de solo suministro de pintura, selladores e impermeabilizantes con entrega a domicilio en Carretera a El Salvador y Ciudad de Guatemala, o bien modalidad llave en mano incluyendo aplicación profesional.',
      },
      {
        q: '¿Qué líneas de pintura Sherwin-Williams manejan bajo pedido y asesoría?',
        a: 'Suministramos líneas arquitectónicas interiores y exteriores como SuperPaint, Duration, A-100, ProMar 200/400, selladores y elastoméricos Loxon, anticorrosivos Kem-Kromik, acabados para madera y epóxicos industriales.',
      },
      {
        q: '¿Pueden entregar colores preparados con código del abanico Sherwin-Williams?',
        a: 'Sí, gestionamos tanto blancos de línea como colores entonados por código oficial (por ejemplo SW 7008 Alabaster, SW 7005 Pure White o SW 7029 Agreeable Gray) en acabado mate, satinado o semibrillante.',
      },
      {
        q: '¿En qué zonas de Guatemala entregan pintura a domicilio y qué métodos de pago aceptan?',
        a: 'Cubrimos Carretera a El Salvador (Km 21.5 Fraijanes, Santa Catarina Pinula, San José Pinula), Ciudad de Guatemala (Zonas 9, 10, 11, 13, 14, 15, 16 y 18), Antigua Guatemala, Mixco y Villa Nueva. Aceptamos tarjeta con POS a domicilio, transferencia bancaria y efectivo con Factura Electrónica FEL SAT (con IVA).',
      },
      {
        q: '¿Atienden pedidos por volumen de cubetas de 5 galones para contratistas y obras con Factura FEL?',
        a: 'Sí. Atendemos pedidos por volumen para contratistas, condominios y empresas (por ejemplo 10, 20 o 40+ cubetas de 5 galones de látex, sellador Loxon y barniz) con despacho directo a obra, coordinación de fechas y Factura Electrónica FEL SAT con IVA. La disponibilidad exacta y programación de ruta se confirman al momento de cotizar.',
      },
      {
        q: '¿Cómo sé cuántas cubetas o galones de pintura Sherwin-Williams necesito comprar?',
        a: 'Nuestro equipo técnico calcula sin costo el rendimiento real según tus metros cuadrados, porosidad del muro y cambio de tono, indicando exactamente cuánto sellador y cuántas cubetas pedir para no gastar de más.',
      },
    ],
  },
  resinas: {
    id: 'resinas',
    number: '05',
    name: 'Resinas Epóxicas',
    shortTitle: 'Resinas Epóxicas',
    seoTitle: 'Pisos de Resina Epóxica en Guatemala | Ideas & Colores',
    metaDescription:
      'Pisos de resina epóxica autonivelante industrial y residencial, porcelanato líquido 3D y mesas de río en Guatemala. Visita técnica sin costo.',
    h1: 'Pisos de Resina Epóxica y Recubrimientos 3D en Guatemala',
    heroSubtitle:
      'Pisos epóxicos autonivelantes de grado industrial, comercial y residencial, acabados porcelanato líquido, tops decorativos y mesas de río.',
    directAnswer:
      'Instalamos pisos de resina epóxica autonivelante de alto tráfico, recubrimientos sanitarios sin juntas, porcelanato líquido 3D y mesas de río en Ciudad de Guatemala, Carretera a El Salvador, Mixco y Villa Nueva. Preparamos el concreto con desbaste mecánico, puente epóxico de adherencia y topcoat de poliuretano UV con garantía escrita y facturación FEL.',
    primaryQuestion:
      '¿Dónde cotizar pisos de resina epóxica autonivelante para residencias, comercios o bodegas en Guatemala?',
    targetAudience:
      'Clínicas, gimnasios, bodegas industriales, comercios de alto tráfico y residencias modernas en Guatemala.',
    ctaText: 'Cotizar resina epóxica',
    imagePath: 'services/servicio-piso-epoxico-v2.webp',
    imageUrl: `${SITE_BASE_URL}/services/servicio-piso-epoxico-v2.webp`,
    imageAlt:
      'Aplicación de piso de resina epóxica autonivelante en Guatemala por Ideas & Colores',
    relatedIds: ['pintura', 'carpinteria', 'instalaciones'],
    technicalHighlights: [
      {
        title: 'Sistemas Autonivelantes sin Juntas',
        desc: 'Superficies continuas 100% higiénicas, fáciles de esterilizar y de alta resistencia a químicos, grasas y abrasión mecánica.',
      },
      {
        title: 'Resistencia para Alto Tráfico e Industria',
        desc: 'Formulaciones epóxicas y de poliuretano diseñadas para soportar tráfico peatonal intenso, clínicas, cocinas industriales, parqueos y bodegas.',
      },
      {
        title: 'Acabados Decorativos y Mesas de Río',
        desc: 'Efecto mármol, metalizado espejo, encapsulados 3D y fabricación artesanal de mesas de río combinando madera fina y epoxi cristal.',
      },
    ],
    faqs: [
      {
        q: '¿Sobre qué superficies se puede aplicar la resina epóxica?',
        a: 'Se puede aplicar sobre losas de concreto niveladas, piso cerámico existente (previo desbaste y puente de adherencia), madera y superficies de cocina o barras.',
      },
      {
        q: '¿Cuánto tiempo tarda en secar y estar listo para el uso un piso epóxico?',
        a: 'El tránsito peatonal ligero suele habilitarse entre 24 y 48 horas tras la capa final, y el curado químico total para carga pesada se completa en 5 a 7 días.',
      },
      {
        q: '¿De qué depende el precio por m² de un piso de resina epóxica en Guatemala?',
        a: 'El presupuesto varía según el estado del concreto o cerámica (desbaste y nivelación), el espesor del sistema autonivelante, el tipo de tránsito (residencial o industrial), el acabado decorativo (sólido, metalizado o 3D) y el área total en metros cuadrados. Evaluamos tu espacio sin costo antes de cotizar.',
      },
    ],
  },
  carpinteria: {
    id: 'carpinteria',
    number: '03',
    name: 'Carpintería a Medida',
    shortTitle: 'Carpintería a Medida',
    seoTitle: 'Pintura de Puertas, Muebles y Pérgolas | Ideas & Colores',
    metaDescription:
      'Guía y servicio profesional: cómo pintar puertas, muebles de madera y pérgolas UV con poliuretano o laca en Guatemala. Entrega en 2–5 días y garantía.',
    h1: 'Pintura de Puertas, Muebles de Madera y Pérgolas UV en Guatemala',
    heroSubtitle:
      'Pintado, laqueado con pistola HVLP/Airless y restauración con poliuretano, laca catalizada o barniz marino UV para puertas, muebles de madera, pérgolas y decks.',
    directAnswer:
      'Restauramos, pintamos y fabricamos puertas principales de madera, muebles, gabinetes de cocina, pérgolas y decks en Carretera a El Salvador, Fraijanes y Ciudad de Guatemala. Aplicamos lijado progresivo (grano 80 a 220), preservante anti-termitas y acabado profesional en poliuretano 2K, laca catalizada o barniz marino UV con entrega en 2 a 5 días hábiles y garantía escrita.',
    primaryQuestion:
      '¿Cómo pintar puertas, muebles de madera o pérgolas en Guatemala sin que se descascaren?',
    targetAudience:
      'Propietarios en Carretera a El Salvador y Ciudad de Guatemala que desean renovar puertas principales, juegos de comedor, cocinas o pérgolas exteriores con acabado duradero.',
    ctaText: 'Cotizar carpintería y barniz',
    imagePath: 'services/servicio-carpinteria-medida-v2.webp',
    imageUrl: `${SITE_BASE_URL}/services/servicio-carpinteria-medida-v2.webp`,
    imageAlt:
      'Pintura y laqueado de muebles de madera, puertas y pérgolas UV en Guatemala por Ideas & Colores',
    relatedIds: ['pintura', 'resinas', 'instalaciones'],
    technicalHighlights: [
      {
        title: 'Puertas de Madera y Poliuretano 2K (3 a 4 días)',
        desc: 'Desmontaje de herrajes, decapado de barniz quemado, sellado de cantos y acabado satinado/mate resistente a sol y humedad.',
      },
      {
        title: 'Barniz Marino y Lasure UV para Pérgolas (2 a 3 días)',
        desc: 'Hidrolavado suave, preservante fungicida anti-polilla y triple capa microporosa con filtro UV para climas exteriores de Guatemala.',
      },
      {
        title: 'Laqueado de Muebles y Cocinas a Pistola (2 a 5 días)',
        desc: 'Desengrase químico, primer bloqueador de taninos y aplicación HVLP/Airless tipo fábrica en tonos sólidos o tintes naturales.',
      },
    ],
    faqs: [
      {
        q: '¿Cómo pintar puertas de madera ya barnizadas para que no se levante la pintura?',
        a: 'Desmontamos chapas, retiramos el barniz viejo con decapado y lijado escalonado (granos 80 a 220), aplicamos sellador aislante en caras y cantos superior/inferior y pulverizamos 2 a 3 capas de poliuretano 2K o laca catalizada. El proceso completo tarda de 3 a 4 días hábiles.',
      },
      {
        q: '¿Qué acabado conviene más para muebles y madera: poliuretano, laca o barniz marino UV?',
        a: 'El poliuretano 2K ofrece máxima dureza para puertas y comedores (4–6 años); la laca catalizada logra colores sólidos suaves tipo fábrica en cocinas y clósets (3–5 años); y el barniz marino o lasure UV es el indicado para pérgolas y decks al sol y lluvia (mantenimiento cada 12–18 meses).',
      },
      {
        q: '¿Cuánto tiempo tarda la pintura o restauración de muebles de madera a domicilio o en taller?',
        a: 'Según el número de piezas y capas de sellador: mantenimiento UV de pérgolas tarda 2 a 3 días hábiles; puertas principales 3 a 4 días hábiles; y laqueado de cocinas o mobiliario completo entre 2 y 5 días hábiles.',
      },
      {
        q: '¿Hacen mantenimiento y pintado de pérgolas, decks y puertas de madera existentes?',
        a: 'Sí, realizamos lijado profundo, decapado de acabados previos, tratamiento preservante anti-termitas y aplicación de tintes, barniz marino UV o lacas poliuretánicas.',
      },
      {
        q: '¿Fabrican muebles sobre diseño y medidas específicas?',
        a: 'Totalmente. Tomamos medidas exactas en tu residencia u oficina para fabricar e instalar cada pieza a medida con garantía por escrito.',
      },
      {
        q: '¿De qué depende el precio de una pérgola de madera en Guatemala y se puede pintar madera barnizada sin lijar?',
        a: 'El costo de una pérgola de madera depende de las dimensiones, especie de madera, tipo de cubierta y acabado UV. En puertas o muebles ya barnizados no recomendamos pintar encima sin lijar ni retirar el acabado oxidado, ya que reduce la adherencia y acelera el descascaramiento.',
      },
    ],
  },
  impresion: {
    id: 'impresion',
    number: '02',
    name: 'Impresión Digital',
    shortTitle: 'Impresión Digital',
    seoTitle: 'Impresión Gran Formato y Rotulación | Ideas & Colores',
    metaDescription:
      'Impresión digital UV gran formato, lona front/backlight, vinil microperforado y rotulación comercial con montaje técnico en Guatemala. Factura FEL.',
    h1: 'Impresión Digital en Gran Formato y Rotulación en Guatemala',
    heroSubtitle:
      'Producción e instalación de lona, vinil adhesivo, microperforado, backlight, acrílico, PVC y rotulación arquitectónica o vehicular en alta resolución.',
    directAnswer:
      'Producimos e instalamos rotulación comercial, vinil adhesivo arquitectónico, microperforado para vidrieras, lonas front/backlight, acrílicos y señalética corporativa en Guatemala. Utilizamos tintas resistentes a radiación UV para exterior con servicio integral llave en mano desde levantamiento en sitio hasta montaje sin burbujas.',
    primaryQuestion:
      '¿Dónde imprimir e instalar rótulos, viniles y lonas resistentes al sol en Guatemala?',
    targetAudience:
      'Comercios, franquicias, oficinas corporativas, colegios y complejos deportivos que requieren imagen gráfica e instalación llave en mano.',
    ctaText: 'Cotizar impresión digital',
    imagePath: 'services/servicio-mantenimiento-oficinas-v2.webp',
    imageUrl: `${SITE_BASE_URL}/services/servicio-mantenimiento-oficinas-v2.webp`,
    imageAlt:
      'Impresión digital en gran formato y rotulación corporativa en Guatemala por Ideas & Colores',
    relatedIds: ['pintura', 'instalaciones', 'carpinteria'],
    technicalHighlights: [
      {
        title: 'Tintas con Protección UV para Exterior',
        desc: 'Impresión de alta densidad cromática resistente a la radiación solar y lluvia en fachadas comerciales y vallas.',
      },
      {
        title: 'Sustratos Rígidos y Flexibles',
        desc: 'Trabajamos sobre vinil brillante/mate, lona front/backlight, mesh, trovicel (PVC), acrílico, ACM, MDF, plywood y coroplast.',
      },
      {
        title: 'Instalación Técnica en Sitio',
        desc: 'Montaje sin burbujas en vidrieras corporativas, muros interiores, señalética industrial y flotillas vehiculares.',
      },
    ],
    faqs: [
      {
        q: '¿Realizan tanto la impresión como la instalación en el local o empresa?',
        a: 'Sí, entregamos el proyecto llave en mano: levantamiento de medidas en sitio, preparación de artes, impresión en alta resolución y montaje técnico seguro.',
      },
      {
        q: '¿Qué materiales recomiendan para fachadas o vidrieras exteriores?',
        a: 'Para vidrieras recomendamos vinil microperforado o vinil polimérico con laminado UV; para rótulos luminosos utilizamos lona Backlight o acrílico termoformado.',
      },
    ],
  },
  plomeria: {
    id: 'plomeria',
    number: '04',
    name: 'Plomería y Mantenimiento',
    shortTitle: 'Plomería & Mantenimiento',
    seoTitle: 'Plomería Técnica y Fugas en Guatemala | Ideas & Colores',
    metaDescription:
      'Plomería en Carretera a El Salvador y Ciudad de Guatemala: detección de fugas, destape de drenajes, trampas de grasa e instalación sanitaria.',
    h1: 'Plomería Técnica y Mantenimiento Hidrosanitario en Guatemala',
    heroSubtitle:
      'Detección y corrección de fugas, instalación de artefactos sanitarios y grifería, limpieza de drenajes, bajadas pluviales y trampas de grasa.',
    directAnswer:
      'Atendemos diagnóstico y reparación de fugas de agua potable, desobstrucción de drenajes, limpieza de bajadas pluviales y trampas de grasa, e instalación de grifería y loza sanitaria en Carretera a El Salvador y Ciudad de Guatemala. Ofrecemos horarios flexibles para comercios y residencias con garantía formal y factura FEL.',
    primaryQuestion:
      '¿Cómo resolver fugas de agua, obstrucciones o mantenimiento de baños y trampas de grasa con respaldo formal?',
    targetAudience:
      'Hogares, restaurantes, plazas comerciales, colegios y oficinas en Carretera a El Salvador y Ciudad de Guatemala.',
    ctaText: 'Solicitar mantenimiento',
    imagePath: 'services/servicio-plomeria-bano-v2.webp',
    imageUrl: `${SITE_BASE_URL}/services/servicio-plomeria-bano-v2.webp`,
    imageAlt:
      'Servicio de plomería técnica y mantenimiento hidrosanitario en Guatemala por Ideas & Colores',
    relatedIds: ['pintura', 'instalaciones', 'resinas'],
    technicalHighlights: [
      {
        title: 'Mantenimiento Correctivo y Preventivo',
        desc: 'Atención ágil a fugas en tuberías de agua potable, cambio de válvulas, sellado sanitario y remodelación de baños.',
      },
      {
        title: 'Desobstrucción Técnica sin Romper',
        desc: 'Limpieza de lavatrastos, lavamanos, duchas, sanitarios, registros y tuberías de drenaje con equipo especializado.',
      },
      {
        title: 'Bajadas Pluviales y Trampas de Grasa',
        desc: 'Limpieza preventiva de canales, bajadas de agua de lluvia y trampas de grasa para residencias, restaurantes y comercios.',
      },
    ],
    faqs: [
      {
        q: '¿Atienden emergencias o mantenimientos programados en comercios y restaurantes?',
        a: 'Sí, trabajamos en horarios flexibles o nocturnos para restaurantes, oficinas y plazas comerciales sin interrumpir la atención al público.',
      },
      {
        q: '¿Instalan grifería, losa sanitaria y calentadores?',
        a: 'Sí, realizamos el desmontaje de equipos antiguos y la instalación hermética de sanitarios, lavamanos, mezcladoras y duchas con garantía.',
      },
    ],
  },
  instalaciones: {
    id: 'instalaciones',
    number: '06',
    name: 'Instalaciones y Otros Servicios',
    shortTitle: 'Instalaciones & Otros',
    seoTitle: 'Tablayeso, Drywall e Instalaciones | Ideas & Colores',
    metaDescription:
      'Instalaciones generales en Guatemala: tablayeso (drywall), luminarias LED, soportes de TV con láser, switches y limpieza técnica en una sola visita.',
    h1: 'Instalaciones Generales y Mantenimiento Locativo en Guatemala',
    heroSubtitle:
      'Montaje técnico de luminarias, soportes de TV, cortineros, cambio de switches/tomacorrientes y limpieza profunda de vidrios, paredes y terrazas.',
    directAnswer:
      'Resolvemos instalaciones generales, trabajos en tablayeso (drywall) y cielo falso, montaje con nivelación láser de luminarias LED y soportes de TV, cambio de switches/tomacorrientes y limpieza técnica de vidrios en Ciudad de Guatemala y Carretera a El Salvador. Agrupa todas tus mejoras en una sola visita técnica garantizada.',
    primaryQuestion:
      '¿Quién realiza instalaciones de lámparas, soportes de TV y mantenimiento locativo integral en un solo equipo?',
    targetAudience:
      'Propietarios en mudanza o remodelación, oficinas corporativas y locales comerciales en Carretera a El Salvador y Ciudad de Guatemala.',
    ctaText: 'Consultar mi necesidad',
    imagePath: 'services/servicio-drywall-cielo-falso-v2.webp',
    imageUrl: `${SITE_BASE_URL}/services/servicio-drywall-cielo-falso-v2.webp`,
    imageAlt:
      'Instalaciones generales, tablayeso y mantenimiento locativo en Guatemala por Ideas & Colores',
    relatedIds: ['pintura', 'plomeria', 'carpinteria'],
    technicalHighlights: [
      {
        title: 'Instalaciones Eléctricas Menores e Iluminación',
        desc: 'Sustitución de apagadores, tomacorrientes, lámparas colgantes, ojos de buey LED y reflectores exteriores.',
      },
      {
        title: 'Montaje con Nivelación Láser',
        desc: 'Fijación segura en concreto, tablayeso o madera para soportes de pantallas TV, espejos, cuadros corporativos y repisas.',
      },
      {
        title: 'Limpieza Técnica de Superficies',
        desc: 'Desmanchado profundo de paredes, lavado de vidrios de altura, pérgolas y preparación integral de inmuebles para entrega o mudanza.',
      },
    ],
    faqs: [
      {
        q: '¿Puedo contratar varias instalaciones pequeñas en una misma visita?',
        a: 'Sí, podemos agrupar en una sola jornada técnica la instalación de lámparas, soportes de TV, retoques de pintura, plomería y cambio de switches.',
      },
      {
        q: '¿Cuentan con anclajes especiales para paredes de tablayeso (drywall)?',
        a: 'Utilizamos anclajes metálicos expansivos y fijación directa a parales estructurales para garantizar total seguridad en pantallas y elementos pesados.',
      },
      {
        q: '¿De qué depende el precio de un trabajo de tablayeso interior o exterior en Guatemala?',
        a: 'El costo depende del tipo de placa (estándar interior, resistente a humedad o cemento/exterior), calibre de perfilería metálica, aislamiento acústico o térmico, acabado con pasta/cinta y altura de instalación. Realizamos visita diagnóstica sin costo.',
      },
    ],
  },
};
