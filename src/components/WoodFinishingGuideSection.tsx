import React, { useState } from 'react';
import {
  ArrowRight,
  Clock,
  Layers,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  CheckCircle2,
  Info,
  MapPin,
} from 'lucide-react';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import {
  WOOD_BEFORE_AFTER_CASES,
  WOOD_FINISH_TYPES,
  WOOD_WORKFLOW_TRACKS,
  WoodWorkflowTrack,
} from '../data/woodGuideData';
import { assetUrl } from '../utils/asset';

interface WoodFinishingGuideSectionProps {
  accent: string;
  textOnAccent: string;
  onQuoteCategory: (categoryTitle: string, customMessage?: string) => void;
}

export const WoodFinishingGuideSection: React.FC<WoodFinishingGuideSectionProps> = ({
  accent,
  textOnAccent,
  onQuoteCategory,
}) => {
  const [activeTrackId, setActiveTrackId] = useState<WoodWorkflowTrack['id']>('puertas');
  const [activeCaseId, setActiveCaseId] = useState<string>(WOOD_BEFORE_AFTER_CASES[0].id);

  const activeTrack =
    WOOD_WORKFLOW_TRACKS.find((t) => t.id === activeTrackId) || WOOD_WORKFLOW_TRACKS[0];
  const activeCase =
    WOOD_BEFORE_AFTER_CASES.find((c) => c.id === activeCaseId) || WOOD_BEFORE_AFTER_CASES[0];

  return (
    <section
      id="guia-acabados-madera"
      aria-labelledby="wood-guide-heading"
      className="space-y-12 text-left scroll-mt-24"
    >
      {/* Header + AEO Direct Summary */}
      <div className="rounded-xl p-7 sm:p-10 bg-[#090E19] text-white border border-[#27324D] shadow-xl space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <span
              className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em]"
              style={{ color: accent }}
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Guía Especializada en Maderas &amp; Acabados Finos</span>
            </span>
            <h2
              id="wood-guide-heading"
              className="text-2xl sm:text-4xl font-black text-white tracking-[-0.03em] font-display leading-tight"
            >
              Pintado de puertas de madera, barniz UV para pérgolas y laqueado de muebles
              <span style={{ color: accent }}>.</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#E2E8F0] leading-relaxed">
              Seleccionamos el sistema químico exacto para el clima de Guatemala (sol de altura,
              humedad y lluvias en Carretera a El Salvador y Ciudad de Guatemala): desde{' '}
              <strong className="text-white">poliuretano bicomponente 2K</strong> y{' '}
              <strong className="text-white">laca catalizada con pistola HVLP/Airless</strong> hasta{' '}
              <strong className="text-white">barniz marino con filtro UV</strong> para pérgolas y decks.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              onQuoteCategory(
                'Carpintería a Medida',
                'Hola, leí la guía de acabados en madera y quiero cotizar pintado/restauración de puerta, pérgola o mueble.'
              )
            }
            className="min-h-[48px] px-5 py-3 rounded-md font-extrabold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shrink-0 hover:opacity-95 transition-opacity cursor-pointer"
            style={{ backgroundColor: accent, color: textOnAccent }}
          >
            <span>Cotizar restauración o pintura</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* 1. Finish Types & Times Matrix */}
        <div className="space-y-4 pt-4 border-t border-[#27324D]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="text-base sm:text-lg font-black text-white font-display flex items-center gap-2">
              <Layers className="w-4 h-4 shrink-0" style={{ color: accent }} aria-hidden="true" />
              <span>Tipos de acabado y tiempos reales de entrega</span>
            </h3>
            <span className="text-xs text-[#CBD5E1]">
              Incluye lijado progresivo, sellador y garantía escrita
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {WOOD_FINISH_TYPES.map((finish) => (
              <article
                key={finish.id}
                className="p-5 rounded-xl bg-[#151D30] border border-[#27324D] flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <span
                    className="inline-block text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md"
                    style={{ backgroundColor: accent, color: textOnAccent }}
                  >
                    {finish.badge}
                  </span>
                  <h4 className="text-lg font-black text-white font-display leading-snug">
                    {finish.name}
                  </h4>
                  <p className="text-xs text-[#E2E8F0] leading-relaxed">{finish.resistanceSummary}</p>

                  <dl className="space-y-2 text-xs pt-2 border-t border-[#27324D]">
                    <div>
                      <dt className="font-bold text-[#CBD5E1]">Ideal para:</dt>
                      <dd className="text-white mt-0.5">{finish.idealFor}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-[#CBD5E1]">Terminación:</dt>
                      <dd className="text-white mt-0.5">{finish.lookAndFeel}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-[#CBD5E1]">Sistema técnico:</dt>
                      <dd className="text-[#E2E8F0] mt-0.5">{finish.recommendedBrandSystem}</dd>
                    </div>
                  </dl>
                </div>

                <div className="pt-3 border-t border-[#27324D] space-y-1.5 text-xs">
                  <div className="flex items-center gap-2 text-white font-bold">
                    <Clock className="w-3.5 h-3.5 shrink-0" style={{ color: accent }} aria-hidden="true" />
                    <span>Tiempo: {finish.executionTime}</span>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-300 font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{finish.durability}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Interactive Protocol by Surface: Puertas vs Pergolas vs Muebles */}
      <div className="rounded-xl p-7 sm:p-10 bg-[#F4F5F7] border border-[#E8E9EE] space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#525663]">
              Protocolo Técnico Paso a Paso
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-[#090E19] font-display">
              Cómo pintamos y restauramos cada pieza de madera
            </h3>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Seleccionar tipo de trabajo en madera"
          >
            {WOOD_WORKFLOW_TRACKS.map((track) => {
              const isSelected = track.id === activeTrack.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTrackId(track.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-md text-xs font-extrabold transition-all cursor-pointer border ${
                    isSelected
                      ? 'shadow-xs border-transparent'
                      : 'bg-white text-[#090E19] border-[#E8E9EE] hover:border-[#090E19]/40'
                  }`}
                  style={isSelected ? { backgroundColor: accent, color: textOnAccent } : undefined}
                >
                  {track.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-5 sm:p-6 rounded-xl bg-white border border-[#E8E9EE] space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#E8E9EE]">
            <div className="space-y-1.5 max-w-3xl">
              <h4 className="text-lg sm:text-xl font-black text-[#090E19] font-display">
                {activeTrack.headline}
              </h4>
              <p className="text-xs sm:text-sm text-[#525663] leading-relaxed">
                {activeTrack.directAnswer}
              </p>
            </div>
            <div className="flex flex-col gap-1.5 shrink-0 text-xs bg-[#F4F5F7] p-3.5 rounded-lg border border-[#E8E9EE]">
              <div className="font-bold text-[#090E19] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#525663]" aria-hidden="true" />
                <span>{activeTrack.estimatedDays}</span>
              </div>
              <div className="text-[#525663] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
                <span>{activeTrack.recommendedFinish}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {activeTrack.steps.map((st) => (
              <div
                key={st.step}
                className="p-4 rounded-lg bg-[#F4F5F7] border border-[#E8E9EE] space-y-2"
              >
                <span
                  className="inline-flex items-center justify-center w-8 h-8 rounded-md text-xs font-black"
                  style={{ backgroundColor: accent, color: textOnAccent }}
                >
                  {st.step}
                </span>
                <h5 className="text-sm font-black text-[#090E19] font-display">{st.title}</h5>
                <p className="text-xs text-[#525663] leading-relaxed">{st.detail}</p>
              </div>
            ))}
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-[#525663]">
              ¿No sabes si tu puerta o mueble necesita laca, tinte o poliuretano? Lo diagnosticamos en tu visita sin costo.
            </p>
            <button
              type="button"
              onClick={() =>
                onQuoteCategory(
                  'Carpintería a Medida',
                  `Solicito diagnóstico y cotización para: ${activeTrack.ctaSubject}.`
                )
              }
              className="min-h-[44px] px-4 py-2 rounded-md text-xs font-extrabold inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer hover:opacity-95"
              style={{ backgroundColor: accent, color: textOnAccent }}
            >
              <span>Cotizar {activeTrack.label}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* 3. Before / After Interactive Showcase + Furniture Lacquering Showcase */}
      <div className="rounded-xl p-6 sm:p-8 lg:p-10 bg-[#090E19] text-white border border-[#27324D] shadow-2xl space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#27324D]">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#CBD5E1]">
              <SlidersHorizontal className="w-4 h-4" style={{ color: accent }} aria-hidden="true" />
              <span>Comparativa Visual Antes / Después en Madera</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white font-display">
              Desliza para ver la recuperación del color y sellado UV
            </h3>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {WOOD_BEFORE_AFTER_CASES.map((c) => {
              const isSelected = c.id === activeCase.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveCaseId(c.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-md text-xs font-extrabold transition-colors cursor-pointer border ${
                    isSelected
                      ? 'border-transparent shadow-xs'
                      : 'bg-[#151D30] text-[#CBD5E1] border-[#27324D] hover:text-white'
                  }`}
                  style={isSelected ? { backgroundColor: accent, color: textOnAccent } : undefined}
                >
                  {c.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-2.5">
            <BeforeAfterSlider
              key={activeCase.id}
              beforeImage={activeCase.beforeImage}
              afterImage={activeCase.afterImage}
              title={activeCase.title}
              showQuickButtons={true}
            />
            <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#CBD5E1]">
              <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                Visualización comparativa referencial de proceso y acabado técnico por Ideas &amp; Colores
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#CBD5E1]">
              <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: accent }} aria-hidden="true" />
              <span>{activeCase.location}</span>
            </div>
            <h4 className="text-xl sm:text-2xl font-black text-white font-display leading-snug">
              {activeCase.title}
            </h4>
            <p className="text-xs sm:text-sm text-[#E2E8F0] leading-relaxed">{activeCase.summary}</p>

            <div className="p-4 rounded-xl bg-[#151D30] border border-[#27324D] space-y-2 text-xs">
              <p className="text-[#CBD5E1]">
                <strong className="text-white">Sistema aplicado:</strong> {activeCase.finishApplied}
              </p>
              <p className="text-[#CBD5E1]">
                <strong className="text-white">Tiempo estimado:</strong> {activeCase.executionTime}
              </p>
              <p className="text-emerald-300 font-semibold">
                <strong>Respaldo:</strong> Garantía escrita en adherencia + Factura FEL SAT
              </p>
            </div>

            {/* Secondary Card: Lacquered Furniture Preview */}
            <div className="p-4 rounded-xl bg-[#151D30] border border-[#27324D] flex items-center gap-4">
              <img
                src={assetUrl('services/servicio-carpinteria-medida-v2.webp')}
                alt="Laqueado de muebles de madera, gabinetes de cocina y clósets en Guatemala por Ideas & Colores"
                width={160}
                height={108}
                loading="lazy"
                decoding="async"
                className="w-24 h-16 rounded-lg object-cover shrink-0 border border-[#27324D]"
              />
              <div className="space-y-1 text-xs">
                <div className="font-black text-white">Laqueado de muebles y cocinas</div>
                <p className="text-[#CBD5E1] leading-snug">
                  Acabado liso con pistola HVLP en blanco, greige o madera natural en 2–5 días.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
