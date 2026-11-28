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

export const SHERWIN_POPULAR_TONES = [
  { code: 'SW 7008', name: 'Alabaster', hex: '#EDEAE0', family: 'Blanco cálido arquitectónico' },
  { code: 'SW 7005', name: 'Pure White', hex: '#EDECE6', family: 'Blanco neutro limpio' },
  { code: 'SW 7029', name: 'Agreeable Gray', hex: '#D1CBC1', family: 'Greige residencial versátil' },
  { code: 'SW 7015', name: 'Repose Gray', hex: '#CCC9C0', family: 'Gris cálido contemporáneo' },
  { code: 'SW 6244', name: 'Naval', hex: '#2F3D4C', family: 'Azul profundo de acento' },
  { code: 'SW 7048', name: 'Urbane Bronze', hex: '#54504A', family: 'Bronce arquitectónico sobrio' },
] as const;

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
