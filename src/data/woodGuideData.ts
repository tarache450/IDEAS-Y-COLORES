import { assetUrl } from '../utils/asset';

export interface WoodFinishComparison {
  id: 'poliuretano' | 'laca' | 'marino-uv';
  name: string;
  badge: string;
  idealFor: string;
  lookAndFeel: string;
  executionTime: string;
  durability: string;
  resistanceSummary: string;
  recommendedBrandSystem: string;
}

export interface WoodWorkflowTrack {
  id: 'puertas' | 'pergolas' | 'muebles';
  label: string;
  headline: string;
  directAnswer: string;
  estimatedDays: string;
  recommendedFinish: string;
  steps: {
    step: string;
    title: string;
    detail: string;
  }[];
  ctaSubject: string;
}

export interface WoodBeforeAfterCase {
  id: string;
  tabLabel: string;
  title: string;
  location: string;
  beforeImage: string;
  afterImage: string;
  finishApplied: string;
  executionTime: string;
  summary: string;
  isReference: boolean;
}

export const WOOD_FINISH_TYPES: WoodFinishComparison[] = [
  {
    id: 'poliuretano',
    name: 'Poliuretano Catalizado (2K)',
    badge: 'Máxima dureza y sellado',
    idealFor: 'Puertas principales, mesas de comedor, pasamanos y muebles de uso diario',
    lookAndFeel: 'Mate sedoso, satinado arquitectónico o semi-brillante uniforme',
    executionTime: '3 a 4 días hábiles (con curado controlado)',
    durability: '4 a 6 años en interior / puertas techadas',
    resistanceSummary: 'Alta resistencia a rayones, vapor, agua, alcohol y limpiadores domésticos.',
    recommendedBrandSystem: 'Fondo sellador poliuretánico 2K + catalizador alifático anti-amarilleo',
  },
  {
    id: 'laca',
    name: 'Laca Catalizada y Laqueado Airless / HVLP',
    badge: 'Color sólido de fábrica',
    idealFor: 'Gabinetes de cocina, clósets, libreros, muebles de baño y repisas',
    lookAndFeel: 'Acabado liso tipo fábrica sin marcas de brocha en blanco, greige, negro o tintes',
    executionTime: '2 a 4 días hábiles según cantidad de hojas',
    durability: '3 a 5 años en interiores residenciales y oficinas',
    resistanceSummary: 'Secado rápido al tacto (30 min), tacto suave y fácil retoque puntual.',
    recommendedBrandSystem: 'Imprimante aislante de veta / MDF + laca catalizada aplicada a pistola fina',
  },
  {
    id: 'marino-uv',
    name: 'Barniz Marino y Lasure con Filtro UV',
    badge: 'Intemperie extrema',
    idealFor: 'Pérgolas exteriores, decks de terraza, portones de madera y aleros al sol/lluvia',
    lookAndFeel: 'Poro abierto natural o semi-brillante que resalta la veta (Nogal, Teca, Cedro, Roble)',
    executionTime: '2 a 3 días hábiles según metraje',
    durability: 'Mantenimiento preventivo recomendado cada 12 a 18 meses',
    resistanceSummary: 'Bloquea radiación UV solar de altura, repele agua de lluvia y previene hongos.',
    recommendedBrandSystem: 'Preservante anti-termitas/fungicida + 2 a 3 capas de barniz marino / lasure UV',
  },
];

export const WOOD_WORKFLOW_TRACKS: WoodWorkflowTrack[] = [
  {
    id: 'puertas',
    label: 'Puertas de Madera',
    headline: '¿Cómo pintar y restaurar puertas de madera sin descascaramiento?',
    directAnswer:
      'Para pintar o barnizar una puerta de madera en Guatemala sin marcas ni desprendimientos, desmontamos herrajes, decapamos por completo el barniz quemado por el sol, lijamos de grano 80 a 220, sellamos los cantos inferior y superior contra humedad y aplicamos sellador + poliuretano o laca UV con pistola en 3 a 4 días hábiles.',
    estimatedDays: '3 a 4 días hábiles (secado libre de polvo)',
    recommendedFinish: 'Poliuretano 2K satinado o Barniz Marino UV para puertas exteriores',
    steps: [
      {
        step: '01',
        title: 'Desmontaje, enmascarado y decapado',
        detail: 'Retiramos chapa y bisagras o protegemos marcos; removemos pintura suelta y barniz oxidado.',
      },
      {
        step: '02',
        title: 'Lijado escalonado y resane de veta',
        detail: 'Desbaste mecánico progresivo (grano 80, 120, 180 y 220) + masilla flexible para madera.',
      },
      {
        step: '03',
        title: 'Tinte entonado y fondo sellador',
        detail: 'Igualamos el tono deseado (Cedro, Nogal, Roble o Blanco/Negro) y aplicamos dos manos selladoras.',
      },
      {
        step: '04',
        title: 'Acabado con pistola HVLP/Airless',
        detail: 'Pulverizado fino en caras y cantos para sellado hermético y entrega limpia garantizada.',
      },
    ],
    ctaSubject: 'Pintado y restauración de puertas de madera',
  },
  {
    id: 'pergolas',
    label: 'Pérgolas y Decks UV',
    headline: 'Restauración y barniz UV para pérgolas y decks exteriores en Guatemala',
    directAnswer:
      'El sol de altura y la lluvia en Carretera a El Salvador, Fraijanes y Ciudad de Guatemala grisearán cualquier madera en meses si solo se aplica barniz común. Hidrolavamos o lijamos hasta abrir el poro sano, aplicamos preservante fungicida y sellamos con lasure o barniz marino con filtro UV en 2 a 3 días hábiles.',
    estimatedDays: '2 a 3 días hábiles según altura y área (m²)',
    recommendedFinish: 'Preservante + Lasure microporoso o Barniz Marino con filtro UV',
    steps: [
      {
        step: '01',
        title: 'Limpieza profunda y remoción de hongo',
        detail: 'Lavado controlado, blanqueador desoxidante de madera y retiro de restos de recubrimiento reseco.',
      },
      {
        step: '02',
        title: 'Lijado orbital y ajuste estructural',
        detail: 'Alisado de vigas, bolillos y duela del deck + apriete de tornillería galvanizada.',
      },
      {
        step: '03',
        title: 'Inmunización preservante anti-polilla',
        detail: 'Aplicación generosa en ensambles, cabezas de viga y uniones expuestas a humedad.',
      },
      {
        step: '04',
        title: 'Sistema triple capa con filtro UV',
        detail: 'Acabado flexible que no se cuartea con los cambios térmicos día/noche.',
      },
    ],
    ctaSubject: 'Mantenimiento de pérgola o deck con barniz UV',
  },
  {
    id: 'muebles',
    label: 'Laqueado de Muebles',
    headline: 'Pintura y laqueado de muebles de madera, cocinas y clósets a medida',
    directAnswer:
      'Renovamos comedores, gabinetes de cocina, puertas de clóset y mobiliario de madera o MDF mediante desengrasado químico, puente adherente y laqueado catalizado con pistola HVLP o Airless fino. Logras un acabado liso tipo fábrica en mate, satinado o semibrillante en 2 a 5 días hábiles.',
    estimatedDays: '2 a 5 días hábiles (en taller o cabina temporal en sitio)',
    recommendedFinish: 'Laca catalizada o Poliuretano 2K lavable (anti-amarilleo)',
    steps: [
      {
        step: '01',
        title: 'Etiquetado de puertas y desengrase',
        detail: 'Numeramos cada hoja y cajón, retiramos tiradores y limpiamos ceras o grasas de cocina.',
      },
      {
        step: '02',
        title: 'Matizado y primer aislante',
        detail: 'Lijado fino para anclaje mecánico + primer bloqueador de taninos para evitar manchas amarillas.',
      },
      {
        step: '03',
        title: 'Capas de color con pistola de alta atomización',
        detail: 'Aplicación cruzada en blanco cálido, greige, gris grafito, verde salvia o tono pantone exacto.',
      },
      {
        step: '04',
        title: 'Curado, nivelado y reinstalación',
        detail: 'Secado controlado, pulido suave si aplica, reajuste de bisagras cierre lento y entrega protegida.',
      },
    ],
    ctaSubject: 'Pintura y laqueado de muebles de madera o cocina',
  },
];

export const WOOD_BEFORE_AFTER_CASES: WoodBeforeAfterCase[] = [
  {
    id: 'puerta-principal',
    tabLabel: 'Puerta de Madera',
    title: 'Restauración y poliuretano satinado en puerta principal de madera',
    location: 'Referencia técnica residencial — Carretera a El Salvador y Ciudad de Guatemala',
    beforeImage: assetUrl('projects/puerta-madera-antes.webp'),
    afterImage: assetUrl('projects/puerta-madera-despues.webp'),
    finishApplied: 'Decapado total + tinte Nogal + Poliuretano 2K satinado con filtro UV',
    executionTime: '3 días hábiles',
    summary:
      'Recuperación integral de puerta de entrada quemada por radiación solar y lluvia: remoción de barniz descascarado, nivelación de veta y sellado bicomponente resistente al clima.',
    isReference: true,
  },
  {
    id: 'pergola-exterior',
    tabLabel: 'Pérgola Barniz UV',
    title: 'Mantenimiento de pérgola exterior y deck con barniz marino UV',
    location: 'Referencia técnica exterior — Fraijanes y Santa Catarina Pinula',
    beforeImage: assetUrl('projects/pergola-deck-antes.webp'),
    afterImage: assetUrl('projects/pergola-deck-madera.webp'),
    finishApplied: 'Lijado orbital + preservante anti-hongos + Lasure/Barniz Marino UV satinado',
    executionTime: '2 a 3 días hábiles',
    summary:
      'Eliminación de oxidación grisácea causada por sol e invierno guatemalteco, devolviendo calidez natural a vigas y duela sin capas plásticas que se levanten.',
    isReference: true,
  },
];
