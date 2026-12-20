import React from 'react';
import { Linkedin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/content';
import { useColorMood } from '../context/ColorMoodContext';
import { GoogleFavoriteButton } from './GoogleFavoriteButton';

interface EditorialReviewBoxProps {
  onNavigate?: (sectionId: string) => void;
}

export const EditorialReviewBox: React.FC<EditorialReviewBoxProps> = ({ onNavigate }) => {
  const { currentMood } = useColorMood();
  const accentColor = currentMood.color || '#0059FF';

  return (
    <section
      aria-label="Revisión humana y responsabilidad editorial"
      className="py-10 sm:py-12 bg-white border-b border-[#E8E9EE]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="rounded-lg bg-[#F4F5F7] border border-[#E8E9EE] border-l-4 p-5 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center gap-5 text-left"
          style={{ borderLeftColor: accentColor }}
        >
          {/* Portrait Monogram Badge */}
          <a
            href={BUSINESS_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Perfil de LinkedIn de ${BUSINESS_INFO.linkedin}`}
            className="relative w-16 h-16 rounded-md bg-[#090E19] text-white flex items-center justify-center shrink-0 font-display font-black text-xl tracking-tight border border-[#27324D] shadow-xs hover:opacity-95 transition-opacity"
          >
            <span>JQ</span>
            <span
              className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-md bg-[#0A66C2] text-white flex items-center justify-center border-2 border-[#F4F5F7]"
              aria-hidden="true"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </span>
          </a>

          {/* Editorial & Technical Attribution Copy */}
          <div className="space-y-2">
            <h2 className="text-base sm:text-lg font-black text-[#090E19] font-display leading-snug">
              Revisión humana y responsabilidad editorial
            </h2>

            <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
              Autor:{' '}
              <a
                href="/#soluciones"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('soluciones');
                  }
                }}
                className="font-bold text-[#090E19] underline decoration-2 underline-offset-4 hover:opacity-80 transition-opacity"
                style={{ textDecorationColor: accentColor }}
              >
                {BUSINESS_INFO.name}
              </a>
              . Revisión técnica y dirección:{' '}
              <a
                href={BUSINESS_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#090E19] underline decoration-2 underline-offset-4 hover:text-[#0A66C2] transition-colors inline-flex items-center gap-1"
                style={{ textDecorationColor: accentColor }}
              >
                <span>{BUSINESS_INFO.linkedin}</span>
              </a>
              .
            </p>

            <p className="text-xs sm:text-sm text-[#525663] leading-relaxed">
              La investigación técnica, estructuración o redacción pueden haber recibido asistencia de IA; las
              fuentes, especificaciones y la versión final fueron validadas por una persona.
            </p>

            <GoogleFavoriteButton theme="light" />
          </div>
        </div>
      </div>
    </section>
  );
};
