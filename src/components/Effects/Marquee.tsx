const ITEMS = [
  'Next.js', 'SEO técnico', 'CRM sob medida', 'Automações', 'Meta Ads', 'Google Ads',
  'Landing Pages', 'Apps iOS & Android', 'SaaS', 'Integrações & APIs', 'Core Web Vitals', 'Analytics',
];

/** Faixa infinita de tecnologias e serviços. */
export function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div
      className="relative overflow-hidden border-y border-white/[0.08] bg-[#08080a] py-6 [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]"
      aria-label="Tecnologias e serviços"
    >
      <ul className="animate-marquee-x flex w-max items-center gap-10 hover:[animation-play-state:paused]">
        {row.map((item, i) => (
          <li
            key={i}
            aria-hidden={i >= ITEMS.length}
            className="flex items-center gap-10 whitespace-nowrap text-2xl text-white/40 sm:text-3xl"
          >
            <span className="font-display italic transition-colors hover:text-white">{item}</span>
            <span className="text-[#c6ff3d]">✦</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
