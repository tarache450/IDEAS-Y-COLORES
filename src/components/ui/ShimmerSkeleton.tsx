import React, { useEffect, useState } from 'react';

interface SectionShimmerSkeletonProps {
  id: string;
  minHeight?: string;
  variant?: 'light' | 'dark';
}

export const SectionShimmerSkeleton: React.FC<SectionShimmerSkeletonProps> = ({
  id,
  minHeight = '360px',
  variant = 'light',
}) => {
  const isDark = variant === 'dark';
  const blockClass = isDark ? 'iyc-shimmer-dark' : 'iyc-shimmer-light';

  return (
    <section
      id={id}
      style={{ minHeight }}
      aria-busy="true"
      aria-label="Cargando sección"
      className={`w-full py-16 px-4 sm:px-6 lg:px-8 border-b ${
        isDark ? 'bg-[#090E19] border-[#27324D]' : 'bg-white border-[#E8E9EE]'
      }`}
    >
      <div className="max-w-7xl mx-auto space-y-6">
        <div className={`h-3.5 w-36 rounded-full ${blockClass}`} />
        <div className={`h-9 w-2/3 max-w-xl rounded-lg ${blockClass}`} />
        <div className={`h-4 w-full max-w-2xl rounded-md ${blockClass}`} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`h-44 rounded-xl border ${blockClass} ${
                isDark ? 'border-[#27324D]' : 'border-[#E8E9EE]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export const SubpageShimmerSkeleton: React.FC = () => (
  <div
    id="subpage-loading"
    aria-busy="true"
    aria-label="Cargando servicio"
    className="min-h-[1600px] bg-[#090E19]"
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
      <div className="h-3.5 w-48 rounded-full iyc-shimmer-dark" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="h-6 w-56 rounded-md iyc-shimmer-dark" />
          <div className="h-12 w-full max-w-xl rounded-lg iyc-shimmer-dark" />
          <div className="h-12 w-3/4 max-w-md rounded-lg iyc-shimmer-dark" />
          <div className="h-24 w-full max-w-xl rounded-xl iyc-shimmer-dark" />
          <div className="flex flex-wrap gap-3 pt-2">
            <div className="h-12 w-44 rounded-md iyc-shimmer-dark" />
            <div className="h-12 w-40 rounded-md iyc-shimmer-dark" />
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="aspect-[4/3] w-full rounded-xl iyc-shimmer-dark border border-[#27324D]" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-10">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-48 rounded-xl iyc-shimmer-dark border border-[#27324D]" />
        ))}
      </div>
    </div>
  </div>
);

export const InitialShimmerScreen: React.FC = () => {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>('visible');

  useEffect(() => {
    const startTime = performance.now();
    const minVisibleMs = 420;
    const maxWaitMs = 1150;
    let fadeTimer: number | undefined;
    let hideTimer: number | undefined;
    let finished = false;

    const triggerDismiss = () => {
      if (finished) return;
      finished = true;
      const elapsed = performance.now() - startTime;
      const delay = Math.max(0, minVisibleMs - elapsed);
      fadeTimer = window.setTimeout(() => {
        setPhase('fading');
        hideTimer = window.setTimeout(() => {
          setPhase('done');
        }, 320);
      }, delay);
    };

    const maxTimer = window.setTimeout(triggerDismiss, maxWaitMs);

    const onReady = () => {
      if (document.fonts && typeof document.fonts.ready?.then === 'function') {
        document.fonts.ready.then(triggerDismiss).catch(triggerDismiss);
      } else {
        triggerDismiss();
      }
    };

    if (document.readyState === 'complete') {
      onReady();
    } else {
      window.addEventListener('load', onReady, { once: true });
    }

    return () => {
      window.removeEventListener('load', onReady);
      window.clearTimeout(maxTimer);
      if (fadeTimer) window.clearTimeout(fadeTimer);
      if (hideTimer) window.clearTimeout(hideTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      id="initial-shimmer-loader"
      role="status"
      aria-live="polite"
      aria-label="Cargando Ideas & Colores"
      className={`fixed inset-0 z-[70] bg-[#090E19] flex flex-col transition-opacity duration-300 ${
        phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Top animated brand spectrum progress line */}
      <div className="h-1 w-full bg-[#151D30] overflow-hidden shrink-0">
        <div
          className="h-full w-1/2 iyc-progress-bar"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, #0059FF 25%, #38BDF8 50%, #FAB82A 75%, #FF5C00 100%)',
          }}
        />
      </div>

      {/* Header skeleton */}
      <div className="h-16 border-b border-[#27324D]/80 px-4 sm:px-6 lg:px-8 flex items-center justify-between max-w-7xl mx-auto w-full shrink-0">
        <div className="h-9 w-28 rounded-md iyc-shimmer-dark" />
        <div className="hidden md:flex items-center gap-6">
          <div className="h-3.5 w-16 rounded-full iyc-shimmer-dark" />
          <div className="h-3.5 w-20 rounded-full iyc-shimmer-dark" />
          <div className="h-3.5 w-28 rounded-full iyc-shimmer-dark" />
          <div className="h-3.5 w-16 rounded-full iyc-shimmer-dark" />
        </div>
        <div className="flex items-center gap-2.5">
          <div className="hidden sm:block h-9 w-24 rounded-md iyc-shimmer-dark" />
          <div className="h-9 w-24 rounded-md iyc-shimmer-dark" />
        </div>
      </div>

      {/* Hero silhouette shimmer */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex flex-col justify-center gap-7">
        <div className="space-y-5 max-w-2xl">
          <div className="h-7 w-56 rounded-md iyc-shimmer-dark border border-[#27324D]" />
          <div className="space-y-3">
            <div className="h-12 sm:h-16 w-4/5 rounded-xl iyc-shimmer-dark" />
            <div className="h-12 sm:h-16 w-full rounded-xl iyc-shimmer-dark" />
          </div>
          <div className="space-y-2.5 pt-1">
            <div className="h-4 w-full max-w-xl rounded-md iyc-shimmer-dark" />
            <div className="h-4 w-5/6 max-w-lg rounded-md iyc-shimmer-dark" />
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <div className="h-12 w-52 rounded-md iyc-shimmer-dark" />
            <div className="h-12 w-40 rounded-md iyc-shimmer-dark" />
            <div className="h-12 w-32 rounded-md iyc-shimmer-dark" />
          </div>
        </div>

        {/* Category pill shimmer grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-3xl pt-2">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="h-11 rounded-md iyc-shimmer-dark border border-[#27324D]/80"
            />
          ))}
        </div>

        <span className="sr-only">Cargando Ideas &amp; Colores Multi-Servicios Guatemala...</span>
      </div>
    </div>
  );
};
