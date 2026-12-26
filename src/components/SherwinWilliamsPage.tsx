import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  CreditCard,
  FileCheck,
  Layers,
  MapPin,
  MessageCircle,
  Paintbrush,
  Palette,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { BUSINESS_INFO, MULTI_SERVICES_CATEGORIES } from '../data/content';
import { SEO_SERVICE_ROUTES } from '../data/seoRoutes';
import {
  SHERWIN_DELIVERY_STEPS,
  SHERWIN_LINE_CATEGORIES,
  SHERWIN_POPULAR_TONES,
  SHERWIN_SUPPLY_MODES,
  SHERWIN_TONE_FAMILIES,
  SherwinLineCategory,
  SherwinToneFamily,
} from '../data/sherwinData';
import { assetUrl } from '../utils/asset';
import { getCategoryLogoTheme, LOGO_SPECTRUM_GRADIENT } from '../utils/logoPalette';
import { buildSafeWhatsAppUrl, sanitizePlainText } from '../utils/security';

interface SherwinWilliamsPageProps {
  onBackToHome: () => void;
  onSelectCategory: (categoryId: string) => void;
  onQuoteRequest: (serviceTitle: string, customMessage: string) => void;
  onOpenCalculator: () => void;
}

const VOLUME_OPTIONS = [
  '1 a 3 Galones',
  '1 Cubeta (5 Galones)',
  '2 a 4 Cubetas',
  '5+ Cubetas (Proyecto / Obra)',
] as const;

const FINISH_OPTIONS = [
  'Satinado lavable',
  'Mate arquitectónico',
  'Semibrillante',
  'Necesito asesoría de acabado',
] as const;

const ZONE_OPTIONS = [
  'Carretera a El Salvador / Fraijanes',
  'Ciudad de Guatemala (Zonas 10, 14, 15, 16)',
  'Ciudad de Guatemala (Otras zonas)',
  'Santa Catarina / San José Pinula',
  'Mixco / San Cristóbal',
  'Villa Nueva / Alrededores',
] as const;

export const SherwinWilliamsPage: React.FC<SherwinWilliamsPageProps> = ({
  onBackToHome,
  onSelectCategory,
  onQuoteRequest,
  onOpenCalculator,
}) => {
  const spec = SEO_SERVICE_ROUTES['pintura-sherwin-williams'];
  const accent = '#0059FF';
  const highlightOrange = '#FF5C00';

  const [activeLineId, setActiveLineId] = useState<SherwinLineCategory['id']>('interiores');
  const [orderMode, setOrderMode] = useState<'solo-pintura' | 'llave-en-mano'>('solo-pintura');
  const [selectedSurfaceLine, setSelectedSurfaceLine] = useState<string>('Interiores Lavables (SuperPaint / Duration / ProMar)');
  const [selectedVolume, setSelectedVolume] = useState<string>(VOLUME_OPTIONS[1]);
  const [selectedFinish, setSelectedFinish] = useState<string>(FINISH_OPTIONS[0]);
  const [selectedZone, setSelectedZone] = useState<string>(ZONE_OPTIONS[0]);
  const [colorInput, setColorInput] = useState<string>('SW 7008 Alabaster');
  const [activeToneFamily, setActiveToneFamily] = useState<'todos' | SherwinToneFamily>('todos');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const activeLine =
    SHERWIN_LINE_CATEGORIES.find((item) => item.id === activeLineId) || SHERWIN_LINE_CATEGORIES[0];

  const visibleTones = useMemo(
    () =>
      activeToneFamily === 'todos'
        ? SHERWIN_POPULAR_TONES
        : SHERWIN_POPULAR_TONES.filter((t) => t.family === activeToneFamily),
    [activeToneFamily]
  );

  const matchedTone = useMemo(() => {
    const normalized = colorInput.trim().toLowerCase();
    return SHERWIN_POPULAR_TONES.find(
      (t) =>
        `${t.code} ${t.name}`.toLowerCase() === normalized ||
        t.code.toLowerCase() === normalized ||
        t.name.toLowerCase() === normalized
    );
  }, [colorInput]);

  const cleanColor = useMemo(
    () => sanitizePlainText(colorInput).slice(0, 80) || 'Blanco / Por definir con asesor',
    [colorInput]
  );

  const orderSummaryText = useMemo(() => {
    const modeLabel =
      orderMode === 'solo-pintura'
        ? 'Solo suministro de pintura Sherwin-Williams a domicilio'
        : 'Suministro Sherwin-Williams + Aplicación profesional Airless';
    return (
      `Hola Ideas & Colores, deseo cotizar un pedido de pintura Sherwin-Williams:\n` +
      `- Modalidad: ${modeLabel}\n` +
      `- Línea / Uso: ${selectedSurfaceLine}\n` +
      `- Cantidad estimada: ${selectedVolume}\n` +
      `- Acabado: ${selectedFinish}\n` +
      `- Color / Código: ${cleanColor}\n` +
      `- Zona de entrega: ${selectedZone}\n` +
      `¿Me apoyan con disponibilidad y cotización formal?`
    );
  }, [orderMode, selectedSurfaceLine, selectedVolume, selectedFinish, cleanColor, selectedZone]);

  const directHeroWaUrl = buildSafeWhatsAppUrl(
    BUSINESS_INFO.whatsappNumber,
    'Hola Ideas & Colores, quiero cotizar pintura Sherwin-Williams con entrega a domicilio en Guatemala.'
  );

  const builderWaUrl = useMemo(
    () => buildSafeWhatsAppUrl(BUSINESS_INFO.whatsappNumber, orderSummaryText),
    [orderSummaryText]
  );

  const relatedDivisions = MULTI_SERVICES_CATEGORIES.filter((c) =>
    spec.relatedIds.includes(c.id as 'pintura' | 'resinas' | 'carpinteria')
  );

  return (
    <div className="bg-white">
      {/* Flagship Dark Hero */}
      <section className="bg-[#090E19] text-white pt-24 pb-16 sm:pt-28 sm:pb-20 border-b border-[#27324D] relative overflow-hidden">
        <div
          className="h-1 w-full absolute bottom-0 left-0 right-0"
          style={{ background: LOGO_SPECTRUM_GRADIENT }}
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Top Navigation & Breadcrumb */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#27324D]">
            <div className="flex items-center gap-3">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onBackToHome();
                }}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#151D30] hover:bg-white/10 text-white border border-[#27324D] text-xs font-bold transition-all"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Volver a Inicio</span>
              </a>

              <nav
                aria-label="Breadcrumb"
                className="text-xs text-[#CBD5E1] hidden sm:flex items-center gap-1.5"
              >
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onBackToHome();
                  }}
                  className="hover:text-white transition-colors"
                >
                  Inicio
                </a>
                <span aria-hidden="true">/</span>
                <a
                  href="/servicios/pintura"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCategory('pintura');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Pintura
                </a>
                <span aria-hidden="true">/</span>
                <span className="font-bold text-white" aria-current="page">
                  Sherwin-Williams a Domicilio
                </span>
              </nav>
            </div>

            <nav
              aria-label="Accesos rápidos de divisiones"
              className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 touch-pan-x -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar"
            >
              {MULTI_SERVICES_CATEGORIES.slice(0, 4).map((cat) => {
                const tabTheme = getCategoryLogoTheme(cat.id, cat.accentColor);
                return (
                  <a
                    key={cat.id}
                    href={`/servicios/${cat.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectCategory(cat.id);
                    }}
                    className="min-h-[42px] px-3.5 py-2 rounded-md text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 bg-[#151D30] hover:bg-white/10 text-[#CBD5E1] hover:text-white border border-[#27324D]"
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: tabTheme.accent }}
                    />
                    <span>{cat.shortTitle}</span>
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Hero Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#CBD5E1]">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#0059FF]" />
                <span>Suministro Original &amp; Asesoría Técnica</span>
                <span className="text-[#27324D]">•</span>
                <span className="text-sky-400">Despacho en Ruta con POS</span>
              </div>

              <h1
                id="sw-page-h1"
                tabIndex={-1}
                className="text-3xl sm:text-5xl lg:text-[52px] font-black text-white tracking-[-0.04em] font-display leading-[1.04]"
              >
                {spec.h1}
                <span style={{ color: highlightOrange }}>.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#E8E9EE] font-medium leading-relaxed">
                {spec.heroSubtitle}
              </p>

              {/* AEO Direct Answer Box */}
              <div className="p-4 sm:p-5 rounded-xl bg-[#151D30] border border-[#27324D] text-xs sm:text-sm space-y-2">
                <h2 className="font-bold text-white text-sm sm:text-base leading-snug">
                  {spec.primaryQuestion}
                </h2>
                <p className="text-[#E2E8F0] leading-relaxed">{spec.directAnswer}</p>
                <div className="pt-2 border-t border-[#27324D] flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#CBD5E1]">
                  <span>✓ Galones (1G) y Cubetas (5G)</span>
                  <span>✓ Tonos por código SW</span>
                  <span>✓ Con o sin mano de obra</span>
                  <span>✓ Factura FEL SAT</span>
                </div>
              </div>

              {/* Primary CTAs */}
              <div className="pt-1 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
                <a
                  href="#armar-pedido-sw"
                  className="group min-h-[50px] inline-flex items-center justify-center gap-3 pl-2 pr-6 py-2 rounded-md text-sm sm:text-base font-bold text-white shadow-lg hover:opacity-95 transition-all"
                  style={{ backgroundColor: accent }}
                >
                  <span className="w-8 h-8 rounded-sm bg-white flex items-center justify-center shrink-0">
                    <ArrowRight className="w-4 h-4 text-[#0059FF]" aria-hidden="true" />
                  </span>
                  <span>Armar pedido de pintura</span>
                </a>

                <a
                  href={directHeroWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[50px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-md text-sm sm:text-base font-bold text-white bg-emerald-700 hover:bg-emerald-800 transition-all"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  <span>Pedir por WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={onOpenCalculator}
                  className="min-h-[50px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md text-xs sm:text-sm font-bold text-white bg-[#151D30] hover:bg-white/10 border border-[#27324D] transition-colors cursor-pointer"
                >
                  <Calculator className="w-4 h-4 text-amber-400" aria-hidden="true" />
                  <span>Calcular m² y cubetas</span>
                </button>
              </div>
            </div>

            {/* Right Hero Visual */}
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden bg-[#151D30] border border-[#27324D] shadow-2xl relative aspect-[4/3.4]">
                <img
                  src={assetUrl(spec.imagePath)}
                  alt={spec.imageAlt}
                  className="w-full h-full object-cover"
                  width={840}
                  height={560}
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090E19]/92 via-[#090E19]/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-xl bg-[#090E19]/92 backdrop-blur-md border border-[#27324D] text-left">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-11 h-11 rounded-md flex items-center justify-center shrink-0 text-white"
                      style={{ backgroundColor: accent }}
                    >
                      <Truck className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-xs font-extrabold text-white uppercase tracking-wider">
                        Ruta Carretera a El Salvador y Ciudad de Guatemala
                      </div>
                      <div className="text-xs text-[#CBD5E1] mt-0.5">
                        Ruta Km 21.5 Fraijanes (solo a domicilio) • Cobro POS contra entrega • Sellado original
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-16">
        {/* Section 1: Technical Line Selector by Surface */}
        <section aria-labelledby="sw-lines-heading" className="space-y-6 text-left">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-3xl">
              <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#525663]">
                Especificación por Sustrato y Clima
              </span>
              <h2
                id="sw-lines-heading"
                className="text-2xl sm:text-4xl font-black text-[#090E19] tracking-[-0.03em] font-display"
              >
                ¿Qué línea Sherwin-Williams necesita tu superficie
                <span style={{ color: accent }}>?</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#525663] leading-relaxed">
                Evita comprar la base equivocada o gastar cubetas extra. Selecciona tu área de trabajo para ver las familias recomendadas y pedir cotización exacta.
              </p>
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Familias de recubrimientos Sherwin-Williams"
            >
              {SHERWIN_LINE_CATEGORIES.map((line) => {
                const isSelected = line.id === activeLine.id;
                return (
                  <button
                    key={line.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveLineId(line.id)}
                    className={`min-h-[44px] px-4 py-2 rounded-md text-xs font-extrabold transition-all cursor-pointer border ${
                      isSelected
                        ? 'text-white border-transparent shadow-xs'
                        : 'bg-[#F4F5F7] text-[#090E19] border-[#E8E9EE] hover:border-[#090E19]/40'
                    }`}
                    style={isSelected ? { backgroundColor: accent } : undefined}
                  >
                    {line.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl p-6 sm:p-8 bg-[#F4F5F7] border border-[#E8E9EE] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2">
                <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#0059FF] text-white">
                  {activeLine.badge}
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-[#090E19] font-display">
                  {activeLine.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#525663] leading-relaxed">
                  {activeLine.summary}
                </p>
              </div>

              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#090E19] block mb-2">
                  Líneas de referencia frecuentes:
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeLine.referenceLines.map((refName) => (
                    <span
                      key={refName}
                      className="px-3 py-1.5 rounded-md bg-white border border-[#E8E9EE] text-xs font-bold text-[#090E19]"
                    >
                      {refName}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#090E19] block mb-2">
                  Superficies recomendadas:
                </span>
                <ul className="space-y-2">
                  {activeLine.idealSurfaces.map((surf) => (
                    <li key={surf} className="text-xs sm:text-sm text-[#525663] flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                      <span>{surf}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 rounded-xl bg-[#090E19] text-white border border-[#27324D] space-y-4">
              <h4 className="text-base font-black font-display text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-sky-400" aria-hidden="true" />
                <span>Ficha de Suministro y Rendimiento</span>
              </h4>

              <dl className="space-y-3 text-xs border-t border-[#27324D] pt-3">
                <div>
                  <dt className="font-bold text-[#CBD5E1]">Acabados disponibles:</dt>
                  <dd className="text-white mt-0.5">{activeLine.finishesAvailable}</dd>
                </div>
                <div>
                  <dt className="font-bold text-[#CBD5E1]">Presentaciones de despacho:</dt>
                  <dd className="text-white mt-0.5">{activeLine.presentations}</dd>
                </div>
                <div>
                  <dt className="font-bold text-[#CBD5E1]">Rendimiento técnico orientativo:</dt>
                  <dd className="text-white mt-0.5">{activeLine.yieldReference}</dd>
                </div>
                <div>
                  <dt className="font-bold text-[#CBD5E1]">Ventaja clave:</dt>
                  <dd className="text-emerald-300 font-semibold mt-0.5">{activeLine.keyAdvantage}</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => {
                  setSelectedSurfaceLine(`${activeLine.tabLabel} (${activeLine.referenceLines.slice(0, 2).join(' / ')})`);
                  const el = document.getElementById('armar-pedido-sw');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="min-h-[46px] w-full py-3 px-4 rounded-md bg-[#0059FF] hover:bg-blue-600 text-white font-extrabold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Seleccionar esta línea para cotizar</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* Section 2: Interactive Quick Order & Color Code Request Builder (No E-commerce Cart, Pure Lead/WhatsApp) */}
        <section
          id="armar-pedido-sw"
          aria-labelledby="sw-order-builder-heading"
          className="rounded-xl p-6 sm:p-10 bg-[#090E19] text-white border border-[#27324D] shadow-2xl space-y-8 text-left scroll-mt-24"
        >
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5 pb-6 border-b border-[#27324D]">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-sky-400">
                <Palette className="w-4 h-4" aria-hidden="true" />
                <span>Solicitud Rápida por Código, Galones o Cubetas</span>
              </span>
              <h2
                id="sw-order-builder-heading"
                className="text-2xl sm:text-4xl font-black text-white font-display tracking-[-0.03em]"
              >
                Arma tu cotización de pintura Sherwin-Williams a domicilio
                <span style={{ color: highlightOrange }}>.</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                Configura en segundos qué necesitas y envíalo directo a nuestro equipo técnico por WhatsApp o al formulario formal para confirmar existencias, entonado y horario de ruta.
              </p>
            </div>

            <div className="flex sm:flex-row lg:flex-col items-center lg:items-end justify-between gap-3 shrink-0">
              <div className="bg-white rounded-xl px-4 py-2 shadow-lg border border-white/20 flex items-center justify-center">
                <img
                  src={assetUrl('services/sherwin-williams-logo.webp')}
                  alt="Sherwin-Williams"
                  width={56}
                  height={80}
                  loading="lazy"
                  decoding="async"
                  className="h-14 sm:h-16 w-auto object-contain"
                />
              </div>
              <span className="text-[11px] font-bold text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 rounded-md">
                Atención inmediata • Sin compra mínima compleja
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Builder Controls */}
            <div className="lg:col-span-7 space-y-5">
              {/* Step A: Modality */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-[#CBD5E1] block">
                  1. ¿Cómo deseas recibir tu pedido?
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setOrderMode('solo-pintura')}
                    className={`min-h-[48px] p-3.5 rounded-lg border text-left transition-all cursor-pointer ${
                      orderMode === 'solo-pintura'
                        ? 'bg-[#0059FF] border-[#0059FF] text-white font-bold'
                        : 'bg-[#151D30] border-[#27324D] text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    <div className="text-xs sm:text-sm font-extrabold">Solo pintura a domicilio</div>
                    <div className="text-[11px] opacity-90 mt-0.5">Galones o cubetas puestas en tu puerta</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderMode('llave-en-mano')}
                    className={`min-h-[48px] p-3.5 rounded-lg border text-left transition-all cursor-pointer ${
                      orderMode === 'llave-en-mano'
                        ? 'bg-[#0059FF] border-[#0059FF] text-white font-bold'
                        : 'bg-[#151D30] border-[#27324D] text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    <div className="text-xs sm:text-sm font-extrabold">Pintura + Aplicación Airless</div>
                    <div className="text-[11px] opacity-90 mt-0.5">Suministro + mano de obra garantizada</div>
                  </button>
                </div>
              </div>

              {/* Step B: Expanded Color Palette with Family Filters + Input */}
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <label htmlFor="sw-color-code-input" className="text-xs font-bold text-[#CBD5E1] block">
                    2. Código o tono Sherwin-Williams (elige uno de los 30 tonos o escribe el tuyo):
                  </label>
                  <span className="text-[11px] text-sky-400 font-semibold">
                    {visibleTones.length} tonos mostrados
                  </span>
                </div>

                {/* Color Family Filter Pills */}
                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrar tonos por familia de color">
                  {SHERWIN_TONE_FAMILIES.map((fam) => {
                    const isFamActive = activeToneFamily === fam.id;
                    return (
                      <button
                        key={fam.id}
                        type="button"
                        onClick={() => setActiveToneFamily(fam.id)}
                        className={`min-h-[34px] px-3 py-1 rounded-md text-[11px] font-bold transition-colors cursor-pointer border ${
                          isFamActive
                            ? 'bg-sky-500 text-[#090E19] border-sky-400 font-extrabold'
                            : 'bg-[#151D30] text-[#CBD5E1] border-[#27324D] hover:text-white hover:border-white/30'
                        }`}
                      >
                        {fam.label}
                      </button>
                    );
                  })}
                </div>

                {/* Swatch Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[252px] overflow-y-auto pr-1">
                  {visibleTones.map((tone) => {
                    const label = `${tone.code} ${tone.name}`;
                    const isPicked = colorInput === label;
                    return (
                      <button
                        key={tone.code}
                        type="button"
                        onClick={() => setColorInput(label)}
                        className={`min-h-[46px] px-2.5 py-2 rounded-lg border text-left inline-flex items-center gap-2.5 transition-all cursor-pointer ${
                          isPicked
                            ? 'bg-white text-[#090E19] border-white shadow-sm'
                            : 'bg-[#151D30] text-[#E2E8F0] border-[#27324D] hover:border-white/40'
                        }`}
                      >
                        <span
                          className="w-5 h-5 rounded-full border border-black/25 shrink-0 shadow-inner"
                          style={{ backgroundColor: tone.hex }}
                          aria-hidden="true"
                        />
                        <span className="min-w-0">
                          <span className={`block text-xs truncate ${isPicked ? 'font-extrabold' : 'font-semibold'}`}>
                            {tone.name}
                          </span>
                          <span className={`block text-[10px] truncate ${isPicked ? 'text-[#525663] font-bold' : 'text-[#CBD5E1]'}`}>
                            {tone.code}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="relative flex items-center">
                  {matchedTone && (
                    <span
                      className="w-5 h-5 rounded-full border border-white/30 absolute left-3.5 pointer-events-none"
                      style={{ backgroundColor: matchedTone.hex }}
                      aria-hidden="true"
                    />
                  )}
                  <input
                    id="sw-color-code-input"
                    type="text"
                    maxLength={80}
                    value={colorInput}
                    onChange={(e) => setColorInput(e.target.value)}
                    placeholder="Ej. SW 7008 Alabaster, Blanco Puro o 'Necesito asesoría de color'"
                    className={`w-full min-h-[46px] ${
                      matchedTone ? 'pl-11' : 'px-4'
                    } pr-4 py-2.5 rounded-lg bg-[#151D30] border border-[#27324D] text-white placeholder:text-slate-400 text-xs sm:text-sm focus:outline-none focus:border-[#0059FF]`}
                  />
                </div>
              </div>

              {/* Step C: Line, Volume, Finish & Zone Selects */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="sw-line-select" className="text-xs font-bold text-[#CBD5E1] block mb-1.5">
                    3. Superficie / Línea requerida:
                  </label>
                  <select
                    id="sw-line-select"
                    value={selectedSurfaceLine}
                    onChange={(e) => setSelectedSurfaceLine(e.target.value)}
                    className="w-full min-h-[46px] px-3.5 py-2.5 rounded-lg bg-[#151D30] border border-[#27324D] text-white text-xs sm:text-sm focus:outline-none focus:border-[#0059FF]"
                  >
                    <option value="Interiores Lavables (SuperPaint / Duration / ProMar)">
                      Interiores Lavables (SuperPaint / Duration / ProMar)
                    </option>
                    <option value="Fachadas y Exterior UV (A-100 / SuperPaint Ext / Loxon)">
                      Fachadas y Exterior UV (A-100 / SuperPaint Ext / Loxon)
                    </option>
                    <option value="Selladores y Primers Alcalinos (Loxon Primer)">
                      Selladores y Primers Alcalinos (Loxon Primer)
                    </option>
                    <option value="Esmaltes, Anticorrosivos o Madera (Kem-Kromik / Sher-Wood)">
                      Esmaltes, Anticorrosivos o Madera (Kem-Kromik / Sher-Wood)
                    </option>
                    <option value="Pisos Industriales y Epóxicos (Macropoxy)">
                      Pisos Industriales y Epóxicos (Macropoxy)
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="sw-volume-select" className="text-xs font-bold text-[#CBD5E1] block mb-1.5">
                    4. Cantidad estimada:
                  </label>
                  <select
                    id="sw-volume-select"
                    value={selectedVolume}
                    onChange={(e) => setSelectedVolume(e.target.value)}
                    className="w-full min-h-[46px] px-3.5 py-2.5 rounded-lg bg-[#151D30] border border-[#27324D] text-white text-xs sm:text-sm focus:outline-none focus:border-[#0059FF]"
                  >
                    {VOLUME_OPTIONS.map((vol) => (
                      <option key={vol} value={vol}>
                        {vol}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="sw-finish-select" className="text-xs font-bold text-[#CBD5E1] block mb-1.5">
                    5. Acabado preferido:
                  </label>
                  <select
                    id="sw-finish-select"
                    value={selectedFinish}
                    onChange={(e) => setSelectedFinish(e.target.value)}
                    className="w-full min-h-[46px] px-3.5 py-2.5 rounded-lg bg-[#151D30] border border-[#27324D] text-white text-xs sm:text-sm focus:outline-none focus:border-[#0059FF]"
                  >
                    {FINISH_OPTIONS.map((fin) => (
                      <option key={fin} value={fin}>
                        {fin}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="sw-zone-select" className="text-xs font-bold text-[#CBD5E1] block mb-1.5">
                    6. Zona de entrega en Guatemala:
                  </label>
                  <select
                    id="sw-zone-select"
                    value={selectedZone}
                    onChange={(e) => setSelectedZone(e.target.value)}
                    className="w-full min-h-[46px] px-3.5 py-2.5 rounded-lg bg-[#151D30] border border-[#27324D] text-white text-xs sm:text-sm focus:outline-none focus:border-[#0059FF]"
                  >
                    {ZONE_OPTIONS.map((z) => (
                      <option key={z} value={z}>
                        {z}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Live Order Summary Card */}
            <div className="lg:col-span-5 p-6 rounded-xl bg-[#151D30] border border-[#27324D] space-y-5">
              <div className="flex items-center justify-between border-b border-[#27324D] pb-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-sky-400">
                  Resumen de Solicitud
                </span>
                <span className="text-xs text-[#CBD5E1]">Factura FEL disponible</span>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-[#E2E8F0]">
                <li>
                  <strong className="text-white">Modalidad:</strong>{' '}
                  {orderMode === 'solo-pintura'
                    ? 'Solo suministro a domicilio'
                    : 'Pintura + Aplicación profesional'}
                </li>
                <li>
                  <strong className="text-white">Línea:</strong> {selectedSurfaceLine}
                </li>
                <li>
                  <strong className="text-white">Volumen:</strong> {selectedVolume}
                </li>
                <li>
                  <strong className="text-white">Acabado:</strong> {selectedFinish}
                </li>
                <li className="flex items-center gap-2 flex-wrap">
                  <strong className="text-white">Tono / Código:</strong>
                  {matchedTone && (
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-white/30 inline-block shrink-0"
                      style={{ backgroundColor: matchedTone.hex }}
                      aria-hidden="true"
                    />
                  )}
                  <span>{cleanColor}</span>
                </li>
                <li className="flex items-center gap-1.5 pt-1 text-emerald-300 font-semibold">
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{selectedZone}</span>
                </li>
              </ul>

              <div className="space-y-3 pt-2">
                <a
                  href={builderWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] w-full py-3.5 px-4 rounded-md bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Cotizar este pedido por WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => onQuoteRequest('Pintura y recubrimientos', orderSummaryText)}
                  className="min-h-[46px] w-full py-3 px-4 rounded-md bg-white hover:bg-slate-100 text-[#090E19] font-extrabold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Pasar datos al formulario formal</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="pt-3 border-t border-[#27324D] flex items-center gap-2 text-[11px] text-[#CBD5E1]">
                <CreditCard className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
                <span>Pago contra entrega con tarjeta (POS móvil) o transferencia bancaria.</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Two Clear Modalities + 4-Step Delivery */}
        <section aria-labelledby="sw-modalities-heading" className="space-y-10 text-left">
          <div className="space-y-1.5 max-w-3xl">
            <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#525663]">
              Flexibilidad Total para Clientes y Contratistas
            </span>
            <h2
              id="sw-modalities-heading"
              className="text-2xl sm:text-3xl font-black text-[#090E19] font-display"
            >
              Compra solo tus cubetas o contrata el proyecto llave en mano
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {SHERWIN_SUPPLY_MODES.map((m) => (
              <div
                key={m.id}
                className={`p-7 rounded-xl border flex flex-col justify-between gap-6 ${
                  m.featured
                    ? 'bg-[#090E19] text-white border-[#27324D] shadow-xl'
                    : 'bg-[#F4F5F7] text-[#090E19] border-[#E8E9EE]'
                }`}
              >
                <div className="space-y-4">
                  <span
                    className={`inline-block text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-md ${
                      m.featured ? 'bg-[#FF5C00] text-[#090E19]' : 'bg-[#0059FF] text-white'
                    }`}
                  >
                    {m.badge}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black font-display">{m.title}</h3>
                  <p className={`text-xs sm:text-sm leading-relaxed ${m.featured ? 'text-[#CBD5E1]' : 'text-[#525663]'}`}>
                    {m.subtitle}
                  </p>
                  <ul className="space-y-2.5 pt-2">
                    {m.highlights.map((item) => (
                      <li key={item} className="text-xs sm:text-sm flex items-start gap-2.5">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            m.featured ? 'text-emerald-400' : 'text-emerald-700'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={m.featured ? 'text-[#E2E8F0]' : 'text-[#090E19]'}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onQuoteRequest('Pintura y recubrimientos', m.quoteSubject)}
                  className={`min-h-[48px] w-full py-3.5 px-5 rounded-md font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-opacity hover:opacity-95 cursor-pointer ${
                    m.featured ? 'bg-[#FF5C00] text-[#090E19]' : 'bg-[#090E19] text-white'
                  }`}
                >
                  <span>{m.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>

          {/* 4-Step Delivery Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SHERWIN_DELIVERY_STEPS.map((st) => (
              <div
                key={st.step}
                className="p-5 rounded-xl bg-[#F4F5F7] border border-[#E8E9EE] space-y-2"
              >
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#0059FF] text-white text-xs font-black">
                  {st.step}
                </span>
                <h3 className="text-sm sm:text-base font-black text-[#090E19] font-display">
                  {st.title}
                </h3>
                <p className="text-xs text-[#525663] leading-relaxed">{st.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3b: Guide — What defines Sherwin-Williams gallon/bucket pricing in Guatemala (ORIGO Pack SEO) */}
        <section
          id="guia-precios-sherwin-williams"
          aria-labelledby="sw-pricing-guide-heading"
          className="rounded-xl p-7 sm:p-10 bg-white border border-[#E8E9EE] text-left space-y-6"
        >
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0059FF]">
              Guía de Compra e Inversión
            </span>
            <h2
              id="sw-pricing-guide-heading"
              className="text-2xl sm:text-3xl font-black text-[#090E19] font-display"
            >
              ¿Qué define el precio de un galón o cubeta Sherwin-Williams en Guatemala?
            </h2>
            <p className="text-xs sm:text-sm text-[#525663] leading-relaxed">
              No operamos carrito ni precios fijos en línea: cada cotización se calcula según la línea, base, acabado y
              metraje real para que compres exactamente lo que tu superficie necesita.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-xl bg-[#F4F5F7] border border-[#E8E9EE] space-y-1.5">
              <h3 className="text-sm sm:text-base font-black text-[#090E19] font-display">
                1. Línea y nivel de desempeño
              </h3>
              <p className="text-xs text-[#525663] leading-relaxed">
                Interiores lavables (SuperPaint, Duration, ProMar 200/400), fachadas UV (A-100, Loxon), anticorrosivos
                (Kem-Kromik), acabados para madera y epóxicos industriales tienen costos distintos según protección.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#F4F5F7] border border-[#E8E9EE] space-y-1.5">
              <h3 className="text-sm sm:text-base font-black text-[#090E19] font-display">
                2. Base y tono entonado
              </h3>
              <p className="text-xs text-[#525663] leading-relaxed">
                Los blancos de línea y tonos claros emplean distinta base que los colores profundos o intensos, lo que
                varía la carga de pigmento y el valor final por galón o cubeta de 5 galones.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#F4F5F7] border border-[#E8E9EE] space-y-1.5">
              <h3 className="text-sm sm:text-base font-black text-[#090E19] font-display">
                3. Galón vs. cubeta y pedidos por volumen
              </h3>
              <p className="text-xs text-[#525663] leading-relaxed">
                Las cubetas de 5 galones optimizan el costo por área. Atendemos pedidos residenciales y de contratistas
                por volumen (látex, sellador y barniz con Factura FEL SAT) en Carretera a El Salvador, Ciudad de
                Guatemala (zonas 9–16 y 18), Antigua Guatemala, Mixco y Villa Nueva.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#334155]">
            <span className="font-bold text-[#090E19]">Servicios relacionados:</span>
            <a
              href="/servicios/pintura"
              onClick={(e) => {
                e.preventDefault();
                onSelectCategory('pintura');
              }}
              className="text-[#0059FF] hover:underline font-semibold"
            >
              Pintura Airless e impermeabilización
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/servicios/carpinteria"
              onClick={(e) => {
                e.preventDefault();
                onSelectCategory('carpinteria');
              }}
              className="text-[#0059FF] hover:underline font-semibold"
            >
              Carpintería y barniz UV
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/servicios/resinas"
              onClick={(e) => {
                e.preventDefault();
                onSelectCategory('resinas');
              }}
              className="text-[#0059FF] hover:underline font-semibold"
            >
              Pisos de resina epóxica
            </a>
            <span aria-hidden="true">·</span>
            <a href="/#calculadora" className="text-[#0059FF] hover:underline font-semibold">
              Calculadora de pintura m²
            </a>
          </div>
          <p className="text-[11px] text-[#525663]">
            Aviso: Esta guía técnica fue estructurada con apoyo de IA y validada por la dirección técnica de Ideas &amp;
            Colores Multi-Servicios. Especialidades adicionales (como pintura de tráfico o azulejos) y horarios de ruta
            se confirman al cotizar.
          </p>
        </section>

        {/* Section 4: AEO FAQs */}
        <section
          aria-labelledby="sw-faq-heading"
          className="rounded-xl p-7 sm:p-10 bg-[#F4F5F7] border border-[#E8E9EE] text-left space-y-6"
        >
          <div className="max-w-3xl">
            <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#525663]">
              Preguntas Frecuentes sobre Suministro y Envío
            </span>
            <h2
              id="sw-faq-heading"
              className="text-2xl sm:text-3xl font-black text-[#090E19] font-display mt-1"
            >
              Dudas comunes al pedir pintura Sherwin-Williams a domicilio
            </h2>
          </div>

          <div className="space-y-3">
            {spec.faqs.map((faq, idx) => (
              <details
                key={faq.q}
                name="sw-exclusive-faq"
                open={idx === 0}
                className="group rounded-xl border border-[#E8E9EE] bg-white open:border-[#090E19] transition-all"
              >
                <summary className="cursor-pointer list-none px-6 py-4 font-extrabold text-sm sm:text-base text-[#090E19] flex items-center justify-between gap-4 min-h-[56px]">
                  <span>{faq.q}</span>
                  <span
                    className="text-[#525663] group-open:rotate-45 transition-transform text-xl leading-none"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <div className="px-6 pb-5 pt-2 text-xs sm:text-sm text-[#525663] leading-relaxed border-t border-[#E8E9EE]">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>

          <p className="text-[11px] text-[#525663] pt-2">
            Nota de transparencia comercial: Ideas &amp; Colores Multi-Servicios brinda asesoría técnica, suministro a domicilio y aplicación profesional de recubrimientos originales. Sherwin-Williams y sus nombres de línea son marcas registradas de sus respectivos titulares.
          </p>
        </section>

        {/* Section 5: Related Divisions */}
        <section aria-labelledby="sw-related-heading" className="space-y-5 text-left">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#525663]">
              Servicios Complementarios
            </span>
            <h2
              id="sw-related-heading"
              className="text-2xl sm:text-3xl font-black text-[#090E19] font-display mt-1"
            >
              ¿También necesitas aplicación Airless, carpintería o pisos epóxicos?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedDivisions.map((rel) => {
              const relTheme = getCategoryLogoTheme(rel.id, rel.accentColor);
              return (
                <div
                  key={rel.id}
                  className="p-6 rounded-xl bg-[#F4F5F7] border border-[#E8E9EE] hover:border-[#090E19]/40 flex flex-col justify-between gap-4 transition-all"
                >
                  <div>
                    <span
                      className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md mb-3"
                      style={{ backgroundColor: relTheme.accent, color: relTheme.textOnAccent }}
                    >
                      Especialidad {rel.number}
                    </span>
                    <h3 className="text-lg font-black text-[#090E19] font-display mb-1">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-[#525663] leading-relaxed">{rel.tagline}</p>
                  </div>

                  <a
                    href={`/servicios/${rel.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectCategory(rel.id);
                    }}
                    className="min-h-[44px] w-full px-4 py-2.5 rounded-md bg-white hover:bg-[#090E19] hover:text-white text-[#090E19] border border-[#E8E9EE] font-bold text-xs flex items-center justify-between transition-colors"
                  >
                    <span>Explorar {rel.shortTitle}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom Conversion Banner */}
        <div className="rounded-xl p-8 sm:p-10 bg-[#090E19] text-white border border-[#27324D] shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8 text-left">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-sky-400">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Suministro Confiable Ideas &amp; Colores</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black font-display text-white">
              Recibe tu pintura Sherwin-Williams directo en obra o residencia
            </h2>
            <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
              Evita filas y traslados pesados. Te asesoramos con el sellador y acabado exacto, despachamos en ruta y emitimos Factura FEL SAT.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
            <button
              type="button"
              onClick={() =>
                onQuoteRequest(
                  'Pintura y recubrimientos',
                  'Deseo cotizar cubetas/galones de pintura Sherwin-Williams a domicilio.'
                )
              }
              className="min-h-[48px] px-6 py-3.5 rounded-md bg-[#FF5C00] hover:opacity-95 text-[#090E19] font-extrabold text-sm transition-opacity flex items-center justify-center gap-2 cursor-pointer"
            >
              <Paintbrush className="w-4 h-4" aria-hidden="true" />
              <span>Solicitar cotización formal</span>
            </button>
            <a
              href={directHeroWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] px-5 py-3.5 rounded-md bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Directo</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
