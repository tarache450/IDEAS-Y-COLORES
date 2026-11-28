export interface SherwinLineCategory {
  id: 'interiores' | 'exteriores' | 'selladores' | 'industrial-madera';
  tabLabel: string;
  badge: string;
  title: string;
  referenceLines: string[];
  summary: string;
  idealSurfaces: string[];
  finishesAvailable: string;
  presentations: string;
  yieldReference: string;
  keyAdvantage: string;
  quotePrompt: string;
}

export interface SherwinSupplyMode {
  id: 'solo-pintura' | 'llave-en-mano';
  badge: string;
  title: string;
  subtitle: string;
  highlights: string[];
  ctaLabel: string;
  quoteSubject: string;
  featured?: boolean;
}

export type SherwinToneFamily =
  | 'blancos'
  | 'grises'
  | 'azules-verdes'
  | 'tierra'
  | 'vivos';

export interface SherwinPopularTone {
  code: string;
  name: string;
  hex: string;
  family: SherwinToneFamily;
  familyLabel: string;
}

export const SHERWIN_TONE_FAMILIES: { id: 'todos' | SherwinToneFamily; label: string }[] = [
  { id: 'todos', label: 'Todos (30)' },
  { id: 'blancos', label: 'Blancos' },
  { id: 'grises', label: 'Grises y Greiges' },
  { id: 'azules-verdes', label: 'Azules y Verdes' },
  { id: 'tierra', label: 'Tierra y Terracota' },
  { id: 'vivos', label: 'Vivos y Pasteles' },
];

export const SHERWIN_POPULAR_TONES: SherwinPopularTone[] = [
  // Blancos
  { code: 'SW 7008', name: 'Alabaster', hex: '#EDEAE0', family: 'blancos', familyLabel: 'Blanco cálido arquitectónico' },
  { code: 'SW 7005', name: 'Pure White', hex: '#EDECE6', family: 'blancos', familyLabel: 'Blanco neutro limpio' },
  { code: 'SW 7006', name: 'Extra White', hex: '#EEEFEC', family: 'blancos', familyLabel: 'Blanco puro luminoso' },
  { code: 'SW 7004', name: 'Snowbound', hex: '#EDEAE4', family: 'blancos', familyLabel: 'Blanco marfil suave' },
  { code: 'SW 7012', name: 'Creamy', hex: '#EFE8DB', family: 'blancos', familyLabel: 'Blanco crema acogedor' },
  { code: 'SW 7566', name: 'Westhighland White', hex: '#F1ECE1', family: 'blancos', familyLabel: 'Blanco cálido clásico' },

  // Grises & Greiges
  { code: 'SW 7029', name: 'Agreeable Gray', hex: '#D1CBC1', family: 'grises', familyLabel: 'Greige residencial versátil' },
  { code: 'SW 7015', name: 'Repose Gray', hex: '#CCC9C0', family: 'grises', familyLabel: 'Gris cálido contemporáneo' },
  { code: 'SW 7016', name: 'Mindful Gray', hex: '#BCBAB2', family: 'grises', familyLabel: 'Gris medio equilibrado' },
  { code: 'SW 7036', name: 'Accessible Beige', hex: '#D1C7B8', family: 'grises', familyLabel: 'Beige arquitectónico' },
  { code: 'SW 9173', name: 'Shiitake', hex: '#C8BEB0', family: 'grises', familyLabel: 'Piedra cálida exterior/interior' },
  { code: 'SW 0055', name: 'Light French Gray', hex: '#C2C0BB', family: 'grises', familyLabel: 'Gris francés atemporal' },
  { code: 'SW 7066', name: 'Gray Matters', hex: '#A6A8A6', family: 'grises', familyLabel: 'Gris urbano neutro' },

  // Azules, Verdes & Carbón
  { code: 'SW 6244', name: 'Naval', hex: '#2F3D4C', family: 'azules-verdes', familyLabel: 'Azul marino profundo' },
  { code: 'SW 6204', name: 'Sea Salt', hex: '#CDD2CA', family: 'azules-verdes', familyLabel: 'Verde-azul sereno' },
  { code: 'SW 6217', name: 'Topsail', hex: '#DCE5E7', family: 'azules-verdes', familyLabel: 'Celeste brisa luminoso' },
  { code: 'SW 9130', name: 'Evergreen Fog', hex: '#95978A', family: 'azules-verdes', familyLabel: 'Verde salvia orgánico' },
  { code: 'SW 6192', name: 'Coastal Plain', hex: '#9DA89B', family: 'azules-verdes', familyLabel: 'Verde eucalipto suave' },
  { code: 'SW 6258', name: 'Tricorn Black', hex: '#2F2F30', family: 'azules-verdes', familyLabel: 'Negro carbón de acento' },

  // Tierra, Crema & Terracota
  { code: 'SW 6106', name: 'Kilim Beige', hex: '#D7C5AE', family: 'tierra', familyLabel: 'Arena cálida tradicional' },
  { code: 'SW 6108', name: 'Latte', hex: '#C6AF94', family: 'tierra', familyLabel: 'Café suave para fachada o sala' },
  { code: 'SW 7526', name: 'Maison Blanche', hex: '#DFD3C3', family: 'tierra', familyLabel: 'Almendra colonial' },
  { code: 'SW 6050', name: 'Cavern Clay', hex: '#AC6B53', family: 'tierra', familyLabel: 'Terracota moderna' },
  { code: 'SW 6354', name: 'Armagnac', hex: '#B56B45', family: 'tierra', familyLabel: 'Arcilla tostada cálida' },
  { code: 'SW 7048', name: 'Urbane Bronze', hex: '#54504A', family: 'tierra', familyLabel: 'Bronce grafito sobrio' },

  // Vivos & Pasteles
  { code: 'SW 6681', name: 'Butter Up', hex: '#F7E3A1', family: 'vivos', familyLabel: 'Amarillo luz suave' },
  { code: 'SW 6583', name: 'Igniting', hex: '#E7B8B5', family: 'vivos', familyLabel: 'Rosa cuarzo contemporáneo' },
  { code: 'SW 6554', name: 'Lite Lavender', hex: '#D5CBE2', family: 'vivos', familyLabel: 'Lavanda serena' },
  { code: 'SW 6750', name: 'Calypso', hex: '#0097A9', family: 'vivos', familyLabel: 'Turquesa comercial' },
  { code: 'SW 6868', name: 'Real Red', hex: '#B5222D', family: 'vivos', familyLabel: 'Rojo intenso corporativo' },
];

export const SHERWIN_LINE_CATEGORIES: SherwinLineCategory[] = [
  {
    id: 'interiores',
    tabLabel: 'Interiores Lavables',
    badge: 'Hogar, Oficinas y Colegios',
    title: 'Pinturas Acrílicas Interiores de Alta Lavabilidad y Bajo Olor',
    referenceLines: ['SuperPaint Interior', 'Duration Home', 'ProMar 200 / 400 Zero VOC', 'Excello / Kem-Tone'],
    summary:
      'Formulaciones acrílicas diseñadas para muros interiores, cielo falso y tablayeso con alto poder cubriente, resistencia al frote continuo y bajo nivel de olor (bajo VOC) para habitar rápido.',
    idealSurfaces: [
      'Salas, comedores y dormitorios residenciales',
      'Tablayeso (drywall) y repello fino en oficinas',
      'Pasillos de alto tránsito, clínicas y colegios',
    ],
    finishesAvailable: 'Mate arquitectónico, Satinado sedoso y Semibrillante',
    presentations: 'Galón (1 gal) y Cubeta (5 galones) — blancos de línea y colores preparados',
    yieldReference: '34 a 40 m² por galón a 1 mano (según porosidad y sellado previo)',
    keyAdvantage: 'Resistencia a manchas domésticas, limpieza frecuente sin perder tono y excelente nivelación.',
    quotePrompt: 'Cotización de pintura Sherwin-Williams para interiores (especificar galones/cubetas y tono)',
  },
  {
    id: 'exteriores',
    tabLabel: 'Fachadas y Exterior UV',
    badge: 'Clima de Guatemala',
    title: 'Recubrimientos 100% Acrílicos y Elastoméricos para Intemperie',
    referenceLines: ['SuperPaint Exterior', 'A-100 100% Acrílica', 'Loxon XP Elastomérico', 'Duration Exterior'],
    summary:
      'Protección superior frente a radiación UV de montaña, lluvias intensas de invierno y humedad ambiental en Carretera a El Salvador, Fraijanes, Mixco y Ciudad de Guatemala.',
    idealSurfaces: [
      'Fachadas residenciales y edificios en condominio',
      'Muros perimetrales de repello, cernido o block visto',
      'Paredes expuestas a lluvia impulsada por viento y neblina',
    ],
    finishesAvailable: 'Mate exterior, Satinado hidro-repelente y Elastomérico puentea-fisuras',
    presentations: 'Galón (1 gal) y Cubeta (5 galones) — bases para tonos claros, medios e intensos',
    yieldReference: '22 a 32 m² por galón a 1 mano (varía entre repello liso y texturizado)',
    keyAdvantage: 'Aditivos fungicidas/alguicidas integrados y película flexible que evita descascaramiento.',
    quotePrompt: 'Cotización de pintura Sherwin-Williams para fachada exterior e intemperie',
  },
  {
    id: 'selladores',
    tabLabel: 'Selladores y Primers',
    badge: 'Adherencia Garantizada',
    title: 'Selladores Alcalinos, Bloqueadores de Humedad y Promotores de Adherencia',
    referenceLines: ['Loxon Conditioner / Primer', 'Multi-Purpose Latex Primer', 'Sellador Acrílico Concentrado'],
    summary:
      'El paso técnico indispensable que evita que la pintura nueva se ampolle, gaste el doble de cubetas o sufra quemado por alcalinidad (salitre) en muros nuevos o reparados.',
    idealSurfaces: [
      'Repello o concreto recién fundido con alcalinidad alta',
      'Paredes con caleo (polvillo blanco) o resanes de masilla',
      'Cambios de colores oscuros a tonos claros o blancos',
    ],
    finishesAvailable: 'Transparente penetrante (acondicionador) y Blanco pigmentado sellador',
    presentations: 'Galón (1 gal) y Cubeta (5 galones)',
    yieldReference: '30 a 42 m² por galón según absorción del sustrato',
    keyAdvantage: 'Optimiza hasta un 25% el rendimiento del acabado final y uniformiza el brillo.',
    quotePrompt: 'Cotización de selladores y primers Sherwin-Williams para preparación de muros',
  },
  {
    id: 'industrial-madera',
    tabLabel: 'Metal, Madera y Pisos',
    badge: 'Alto Desempeño',
    title: 'Anticorrosivos, Esmaltes, Línea Madera y Epóxicos Industriales',
    referenceLines: ['Kem-Kromik Anticorrosivo', 'Esmaltes Alquídicos / Uretanos', 'Línea Madera Sher-Wood', 'Macropoxy / Epóxicos'],
    summary:
      'Sistemas de protección pesada y ebanistería para estructuras metálicas, portones, pérgolas, muebles de madera y pisos comerciales o de bodega sometidos a abrasión.',
    idealSurfaces: [
      'Portones, rejas, pérgolas metálicas y cerchas industriales',
      'Puertas de madera, zócalos y mobiliario interior/exterior',
      'Pisos de concreto en parqueos, talleres, clínicas y bodegas',
    ],
    finishesAvailable: 'Mate anticorrosivo, Satinado, Alto Brillo y Catalizado 2K',
    presentations: 'Galón (1 gal), Kits Bicomponentes (A+B) y Cubeta (5 galones)',
    yieldReference: 'Según espesor de película seca (mils) y sistema especificado',
    keyAdvantage: 'Asesoría técnica previa para evitar incompatibilidad entre solventes, catalizadores y sustratos.',
    quotePrompt: 'Cotización de recubrimiento Sherwin-Williams para metal, madera o piso industrial',
  },
];

export const SHERWIN_SUPPLY_MODES: SherwinSupplyMode[] = [
  {
    id: 'solo-pintura',
    badge: 'Despacho Directo en Ruta',
    title: '1. Solo Suministro de Pintura a Domicilio',
    subtitle: 'Ideal si ya cuentas con tu pintor, personal de mantenimiento o harás el proyecto tú mismo.',
    highlights: [
      'Cubetas (5 gal) y galones (1 gal) originales sellados puestos en tu puerta u obra',
      'Preparación de tonos por código (ej. SW 7008 Alabaster) y colores de línea',
      'Asesoría técnica sin costo para calcular exactamente cuánto sellador y pintura comprar',
      'Pago seguro con POS a domicilio o transferencia bancaria + Factura Electrónica FEL SAT',
    ],
    ctaLabel: 'Pedir solo pintura a domicilio',
    quoteSubject: 'Pedido de solo pintura Sherwin-Williams con entrega a domicilio',
  },
  {
    id: 'llave-en-mano',
    badge: 'Opción Más Solicitada • Hasta 20% Promo',
    title: '2. Suministro Sherwin-Williams + Aplicación Airless',
    subtitle: 'Solución integral sin preocupaciones: nosotros llevamos los materiales, protegemos y pintamos.',
    highlights: [
      'Visita diagnóstica gratuita con muestrario físico de colores en tu residencia o empresa',
      'Preparación completa de paredes: lijado, tratamiento antihongos, resane y sellador',
      'Aplicación uniforme con equipos Airless o rodillo profesional en menor tiempo',
      'Doble respaldo con certificado de garantía formal por escrito en producto y mano de obra',
    ],
    ctaLabel: 'Cotizar pintura + aplicación',
    quoteSubject: 'Cotización llave en mano: pintura Sherwin-Williams + aplicación profesional',
    featured: true,
  },
];

export const SHERWIN_DELIVERY_STEPS = [
  {
    step: '01',
    title: 'Envíanos tu tono, línea o m²',
    detail: 'Indícanos por WhatsApp el código de color (o foto de referencia), tipo de pared y ubicación.',
  },
  {
    step: '02',
    title: 'Validación técnica y cotización',
    detail: 'Verificamos la base correcta (interior/exterior/sellador) y te enviamos cotización formal rápida.',
  },
  {
    step: '03',
    title: 'Preparación de color y ruta',
    detail: 'Gestionamos tus galones o cubetas selladas con entonado preciso y coordinamos ventana de entrega.',
  },
  {
    step: '04',
    title: 'Entrega en sitio y Factura FEL',
    detail: 'Recibe en Carretera a El Salvador o Ciudad de Guatemala con pago vía POS o transferencia.',
  },
] as const;
