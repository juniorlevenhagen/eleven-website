import React from 'react';
import { Check, Sparkles } from 'lucide-react';

interface SummaryBoxProps {
  selectedOptions: {
    siteType: string | null;
    features: string[];
    extras: string[];
  };
  siteTypes: Record<string, string>;
  features: Record<string, string>;
  extras: Record<string, string>;
  title?: string;
}

/** Lista o que o cliente escolheu no configurador. */
export const SummaryBox = ({
  selectedOptions,
  siteTypes,
  features,
  extras,
  title = 'Resumo das suas escolhas',
}: SummaryBoxProps) => {
  if (
    !selectedOptions.siteType &&
    selectedOptions.features.length === 0 &&
    selectedOptions.extras.length === 0
  ) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-black/30 p-6">
      <h3 className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-[#c6ff3d]">
        {title}
      </h3>
      <dl className="space-y-5 text-sm">
        {selectedOptions.siteType && (
          <div>
            <dt className="mb-1 text-white/40">Tipo de projeto</dt>
            <dd className="text-base font-medium text-white">
              {siteTypes[selectedOptions.siteType]}
            </dd>
          </div>
        )}
        {selectedOptions.features.length > 0 && (
          <div>
            <dt className="mb-2 text-white/40">Funcionalidades</dt>
            <dd>
              <ul className="space-y-1.5">
                {selectedOptions.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-white/80">
                    <Check className="h-4 w-4 text-[#c6ff3d]" aria-hidden="true" />
                    {features[f]}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        )}
        {selectedOptions.extras.length > 0 && (
          <div>
            <dt className="mb-2 text-white/40">Recursos extras</dt>
            <dd>
              <ul className="space-y-1.5">
                {selectedOptions.extras.map((x) => (
                  <li key={x} className="flex items-center gap-2 text-white/80">
                    <Sparkles className="h-4 w-4 text-[#7cf5ff]" aria-hidden="true" />
                    {extras[x]}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        )}
      </dl>
    </div>
  );
};
