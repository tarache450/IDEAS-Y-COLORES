import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  Sparkles,
  FileCheck,
  Paintbrush,
  Printer,
  Hammer,
  Droplets,
  Wrench,
} from 'lucide-react';
import { MULTI_SERVICES_CATEGORIES, BUSINESS_INFO } from '../data/content';
import { SEO_SERVICE_ROUTES, ServiceSlug } from '../data/seoRoutes';
import { buildSafeWhatsAppUrl } from '../utils/security';
import { getCategoryLogoTheme, LOGO_SPECTRUM_GRADIENT } from '../utils/logoPalette';
import { assetUrl } from '../utils/asset';
import { WoodFinishingGuideSection } from './WoodFinishingGuideSection';

interface ServiceCategoryPageProps {
  categoryId: string;
  onBackToHome: () => void;
  onSelectCategory: (categoryId: string) => void;
  onQuoteCategory: (categoryTitle: string, customMessage?: string) => void;
  onOpenTool?: (tool: 'color' | 'calculadora') => void;
}

export const ServiceCategoryPage: React.FC<ServiceCategoryPageProps> = ({
  categoryId,
  onBackToHome,
  onSelectCategory,
  onQuoteCategory,
  onOpenTool,
}) => {
  const category =
    MULTI_SERVICES_CATEGORIES.find((c) => c.id === categoryId) || MULTI_SERVICES_CATEGORIES[0];

  const spec = SEO_SERVICE_ROUTES[category.id as ServiceSlug] || SEO_SERVICE_ROUTES.pintura;
  const catTheme = getCategoryLogoTheme(category.id, category.accentColor);
  const accent = catTheme.accent;
  const textOnAccent = catTheme.textOnAccent;
  const arrowTint = accent === '#FAB82A' ? '#B45309' : accent;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [categoryId]);

  const iconMap: Record<string, React.ReactNode> = {
    pintura: <Paintbrush className="w-6 h-6" aria-hidden="true" />,
    impresion: <Printer className="w-6 h-6" aria-hidden="true" />,
    carpinteria: <Hammer className="w-6 h-6" aria-hidden="true" />,
    plomeria: <Droplets className="w-6 h-6" aria-hidden="true" />,
    resinas: <Sparkles className="w-6 h-6" aria-hidden="true" />,
    instalaciones: <Wrench className="w-6 h-6" aria-hidden="true" />,
  };

  const relatedCategories = MULTI_SERVICES_CATEGORIES.filter((c) =>
    spec.relatedIds.includes(c.id as ServiceSlug)
  );

  const directWaUrl = buildSafeWhatsAppUrl(
    BUSINESS_INFO.whatsappNumber,
    `Hola Ideas & Colores, estoy viendo la página de ${category.title} y quiero solicitar asesoría y cotización.`
  );

  return (
    <div className="bg-white">
      {/* Dark Roofera Dedicated Category Page Header */}
      <section className="bg-[#090E19] text-white pt-24 pb-16 sm:pt-28 sm:pb-20 border-b border-[#27324D] relative overflow-hidden">
        <div
          className="h-1 w-full absolute bottom-0 left-0 right-0"
          style={{ background: LOGO_SPECTRUM_GRADIENT }}
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Category Switcher Bar & Return Home */}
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
                <span>Volver a Servicios</span>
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
                <span>Servicios</span>
                <span aria-hidden="true">/</span>
                <span className="font-bold text-white" aria-current="page">
                  {category.title}
                </span>
              </nav>
            </div>

            <nav
              aria-label="Cambiar de categoría de servicio"
              className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 touch-pan-x -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar"
            >
              {MULTI_SERVICES_CATEGORIES.map((cat) => {
                const isCurrent = cat.id === category.id;
                const tabTheme = getCategoryLogoTheme(cat.id, cat.accentColor);
                return (
                  <a
                    key={cat.id}
                    href={`/servicios/${cat.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectCategory(cat.id);
                    }}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`min-h-[42px] px-3.5 py-2 rounded-md text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 border ${
                      isCurrent
                        ? 'shadow-sm'
                        : 'bg-[#151D30] hover:bg-white/10 text-[#B8BCC6] border-[#27324D]'
                    }`}
                    style={
                      isCurrent
                        ? {
                            backgroundColor: tabTheme.accent,
                            borderColor: tabTheme.accent,
                            color: tabTheme.textOnAccent,
                          }
                        : undefined
                    }
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{
                        backgroundColor: isCurrent ? tabTheme.textOnAccent : tabTheme.accent,
                      }}
                    />
                    <span className="font-mono text-[10px] opacity-80">{cat.number}</span>
                    <span>{cat.shortTitle}</span>
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Dedicated Category Hero */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[#B8BCC6]">
                <span className="w-2.5 h-2.5 rounded-xs" style={{ backgroundColor: accent }} />
                <span>División Especializada {category.number}</span>
                <span className="text-[#27324D]">•</span>
                <span style={{ color: accent }}>Garantía por Escrito</span>
              </div>

              <h1
                id="service-page-h1"
                tabIndex={-1}
                className="text-3xl sm:text-5xl lg:text-[54px] font-black text-white tracking-[-0.04em] font-display leading-[1.04]"
              >
                {spec.h1}
                <span style={{ color: accent }}>.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#E8E9EE] font-medium leading-relaxed">
                {spec.heroSubtitle}
              </p>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                {category.description}
              </p>

              {/* AEO Direct Answer & Audience Intent Box */}
              <div className="p-4 sm:p-5 rounded-xl bg-[#151D30] border border-[#27324D] text-xs sm:text-sm space-y-2">
                <h2 className="font-bold text-white text-sm sm:text-base leading-snug">
                  {spec.primaryQuestion}
                </h2>
                <p className="text-[#E2E8F0] leading-relaxed">{spec.directAnswer}</p>
                <p className="text-xs text-[#CBD5E1] pt-1 border-t border-[#27324D]">
                  <strong className="text-white">Ideal para:</strong> {spec.targetAudience}
                </p>
              </div>

              {/* Primary CTAs */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={() =>
                    onQuoteCategory(
                      category.title,
                      `Solicito visita técnica y cotización para el servicio especializado de ${category.title}.`
                    )
                  }
                  className="group min-h-[50px] inline-flex items-center justify-center gap-3 pl-2 pr-6 py-2 rounded-md text-sm sm:text-base font-bold shadow-lg hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer"
                  style={{ backgroundColor: accent, color: textOnAccent }}
                >
                  <span className="w-8 h-8 rounded-sm bg-white flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-95">
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      style={{ color: arrowTint }}
                      aria-hidden="true"
                    />
                  </span>
                  <span>{category.ctaText}</span>
                </button>

                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[50px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-md text-sm sm:text-base font-bold text-white bg-emerald-700 hover:bg-emerald-800 transition-all"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  <span>Cotizar por WhatsApp</span>
                </a>
              </div>

              {/* Tool Shortcuts for Pintura / Resinas */}
              {(category.id === 'pintura' || category.id === 'resinas') && onOpenTool && (
                <div className="p-4 rounded-xl bg-[#151D30] border border-[#27324D] flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs sm:text-sm">
                    <strong style={{ color: accent }} className="block">
                      ¿Quieres simular colores o calcular m²?
                    </strong>
                    <span className="text-[#B8BCC6]">
                      Usa nuestras herramientas interactivas antes de cotizar.
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenTool('color')}
                      className="min-h-[42px] px-3.5 py-2 rounded-md bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      Estudio de Color
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenTool('calculadora')}
                      className="min-h-[42px] px-3.5 py-2 rounded-md text-xs font-bold transition-opacity hover:opacity-90 cursor-pointer"
                      style={{ backgroundColor: accent, color: textOnAccent }}
                    >
                      Calculadora m²
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Right Image Showcase */}
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden bg-[#151D30] border border-[#27324D] shadow-2xl relative aspect-[4/3.4]">
                <img
                  src={assetUrl(spec.imagePath)}
                  alt={spec.imageAlt}
                  className="w-full h-full object-cover"
                  width={1264}
                  height={848}
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090E19]/90 via-[#090E19]/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-xl bg-[#090E19]/90 backdrop-blur-md border border-[#27324D] text-left">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-11 h-11 rounded-md flex items-center justify-center shrink-0"
                      style={{ backgroundColor: accent, color: textOnAccent }}
                    >
                      {iconMap[category.id]}
                    </div>
                    <div>
                      <div className="text-xs font-extrabold text-white uppercase tracking-wider">
                        Carretera a El Salvador y Ciudad de Guatemala
                      </div>
                      <div className="text-xs text-[#B8BCC6] mt-0.5">
                        Visita técnica sin costo • Factura FEL SAT • Garantía formal
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main White Content Area: Technical Specs, Matrix & Category FAQs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Technical Highlights */}
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl sm:text-4xl font-black text-[#090E19] tracking-[-0.03em] font-display text-left">
              Alcance Técnico y Diferenciadores
              <span style={{ color: accent }}>.</span>
            </h2>
            <div className="space-y-4">
              {spec.technicalHighlights.map((hl, idx) => (
                <div
                  key={hl.title}
                  className="p-6 rounded-xl bg-[#F4F5F7] border border-[#E8E9EE] text-left"
                >
                  <div className="flex items-start gap-4">
                    <span
                      className="w-9 h-9 rounded-md flex items-center justify-center text-xs font-black shrink-0 mt-0.5"
                      style={{ backgroundColor: accent, color: textOnAccent }}
                    >
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="text-base sm:text-lg font-black text-[#090E19] font-display mb-1">
                        {hl.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#525663] leading-relaxed">{hl.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Compatibility Matrix Dark Card */}
          <div className="lg:col-span-5">
            <div className="p-7 rounded-xl bg-[#090E19] text-white border border-[#27324D] shadow-xl space-y-6 text-left h-full flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <span
                    className="text-xs font-extrabold uppercase tracking-[0.14em] block mb-2"
                    style={{ color: accent }}
                  >
                    Ficha de Compatibilidad
                  </span>
                  <h2 className="text-xl font-black font-display text-white">
                    Superficies, Sustratos y Líneas
                  </h2>
                </div>

                <div>
                  <span className="text-xs font-semibold text-[#CBD5E1] block mb-2.5">
                    Superficies y aplicaciones atendidas:
                  </span>
                  <ul className="flex flex-wrap gap-2" role="list">
                    {category.surfacesOrApps.map((s) => (
                      <li
                        key={s}
                        className="text-xs font-semibold px-3 py-1.5 rounded-md bg-[#151D30] text-[#E8E9EE] border border-[#27324D] flex items-center gap-1.5"
                      >
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-emerald-400 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#27324D]">
                  <span className="text-xs font-semibold text-[#CBD5E1] block mb-2.5">
                    Líneas de trabajo disponibles:
                  </span>
                  <ul className="space-y-2" role="list">
                    {category.linesOrServices.map((line) => (
                      <li
                        key={line}
                        className="text-xs sm:text-sm text-[#E8E9EE] flex items-center gap-2"
                      >
                        <span
                          className="w-2 h-2 rounded-xs shrink-0"
                          style={{ backgroundColor: accent }}
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-[#27324D]">
                <button
                  type="button"
                  onClick={() =>
                    onQuoteCategory(category.title, `Solicito cotización para ${category.title}.`)
                  }
                  className="min-h-[48px] w-full py-3.5 rounded-md font-extrabold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 hover:opacity-95 cursor-pointer"
                  style={{ backgroundColor: accent, color: textOnAccent }}
                >
                  <span>Agendar evaluación técnica sin costo</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated Sherwin-Williams Paint Delivery Banner on /servicios/pintura */}
        {category.id === 'pintura' && (
          <div className="rounded-xl p-6 sm:p-8 bg-[#090E19] text-white border border-[#27324D] shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 text-left">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-sky-400">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>Suministro de Pintura Original • Con o Sin Aplicación</span>
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white font-display">
                ¿Necesitas pedir pintura Sherwin-Williams a domicilio en Guatemala?
              </h2>
              <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                Despachamos galones y cubetas de 5 galones (SuperPaint, Duration, ProMar, A-100 y selladores Loxon) con igualación de tonos por código, pago con POS en sitio y Factura FEL SAT en Carretera a El Salvador y Ciudad de Guatemala.
              </p>
            </div>
            <a
              href="/servicios/pintura-sherwin-williams"
              onClick={(e) => {
                e.preventDefault();
                onSelectCategory('pintura-sherwin-williams');
              }}
              className="min-h-[48px] px-5 py-3 rounded-md bg-[#0059FF] hover:bg-blue-600 text-white font-extrabold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shrink-0 transition-colors"
            >
              <span>Ver catálogo y envío Sherwin-Williams</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        )}

        {/* Dedicated Carpentry & Wood Finishing Landing Section (Search Console Intent) */}
        {category.id === 'carpinteria' && (
          <WoodFinishingGuideSection
            accent={accent}
            textOnAccent={textOnAccent}
            onQuoteCategory={onQuoteCategory}
          />
        )}

        {/* Category FAQs */}
        <div className="rounded-xl p-7 sm:p-10 bg-[#F4F5F7] border border-[#E8E9EE] text-left">
          <div className="max-w-3xl mb-6">
            <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#525663]">
              Preguntas Frecuentes de la Especialidad
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#090E19] font-display mt-1">
              Dudas comunes sobre {category.title}
            </h2>
          </div>

          <div className="space-y-3">
            {spec.faqs.map((faq, idx) => (
              <details
                key={faq.q}
                name="category-exclusive-faq"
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
        </div>

        {/* Complementary Categories */}
        <div className="space-y-5 text-left">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#525663]">
              Otras Páginas de Servicio
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-[#090E19] font-display mt-1">
              Combina {category.shortTitle} con otras divisiones
              <span style={{ color: accent }}>.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedCategories.map((rel) => {
              const relTheme = getCategoryLogoTheme(rel.id, rel.accentColor);
              return (
                <div
                  key={rel.id}
                  className="p-6 rounded-xl bg-[#F4F5F7] border border-[#E8E9EE] hover:border-[#090E19]/40 flex flex-col justify-between gap-4 transition-all hover:-translate-y-0.5"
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
        </div>

        {/* Conversion Banner */}
        <div className="rounded-xl p-8 sm:p-10 bg-[#090E19] text-white border border-[#27324D] shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8 text-left">
          <div className="space-y-2 max-w-2xl">
            <span
              className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider"
              style={{ color: accent }}
            >
              <FileCheck className="w-4 h-4" aria-hidden="true" />
              <span>Respaldo Formal Ideas &amp; Colores</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black font-display text-white">
              ¿Listo para cotizar tu proyecto de {category.shortTitle}?
            </h2>
            <p className="text-xs sm:text-sm text-[#B8BCC6] leading-relaxed">
              Diagnóstico técnico sin costo en Carretera a El Salvador y Ciudad de Guatemala,
              presupuesto desglosado en menos de 24 horas y garantía por escrito.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
            <button
              type="button"
              onClick={() =>
                onQuoteCategory(category.title, `Me interesa cotizar un proyecto de ${category.title}.`)
              }
              className="min-h-[48px] px-6 py-3.5 rounded-md font-extrabold text-sm transition-opacity hover:opacity-95 flex items-center justify-center gap-2 cursor-pointer"
              style={{ backgroundColor: accent, color: textOnAccent }}
            >
              <span>Abrir formulario de cotización</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href={directWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] px-5 py-3.5 rounded-md bg-[#151D30] hover:bg-black text-white font-bold text-sm border border-[#27324D] transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" aria-hidden="true" />
              <span>WhatsApp Directo</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
