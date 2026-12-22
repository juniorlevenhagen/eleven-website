import Link from 'next/link';
import { Workflow, Globe, Smartphone, TrendingUp, ArrowUpRight } from 'lucide-react';
import { SpotlightCard } from '@/components/Effects/SpotlightCard';

const SERVICES = [
  {
    id: 'sites',
    tag: 'Conversão',
    title: 'Sites & Landing Pages',
    description:
      'Websites e landing pages ultra-velozes, com design memorável e pensados estrategicamente para converter o visitante em cliente.',
    features: [
      'Next.js e otimização Core Web Vitals',
      'SEO de ponta para o Google',
      'Design exclusivo e responsivo',
      'Integração rápida de leads e analytics',
    ],
    icon: Globe,
    accent: '#c6ff3d',
    glow: 'rgba(198,255,61,0.16)',
    span: 'lg:col-span-4 lg:row-span-2',
    featured: true,
  },
  {
    id: 'crm',
    tag: 'Eficiência',
    title: 'CRM & Automações',
    description:
      'Centralize seus clientes e elimine tarefas manuais. Integramos HubSpot, Salesforce ou criamos seu próprio CRM sob medida.',
    features: ['Réguas de WhatsApp/E-mail', 'Dashboards em tempo real'],
    icon: Workflow,
    accent: '#ffb547',
    glow: 'rgba(255,181,71,0.16)',
    span: 'lg:col-span-2',
  },
  {
    id: 'apps',
    tag: 'Sistemas',
    title: 'Apps & SaaS',
    description:
      'Softwares sob medida, plataformas SaaS, painéis internos e apps iOS e Android.',
    features: ['APIs e pagamentos', 'Segurança de dados'],
    icon: Smartphone,
    accent: '#a78bfa',
    glow: 'rgba(167,139,250,0.18)',
    span: 'lg:col-span-2',
  },
  {
    id: 'marketing',
    tag: 'Aquisição',
    title: 'Marketing & Growth',
    description:
      'Tráfego pago (Google/Meta Ads), SEO e funis de atração para trazer clientes qualificados — medidos por dados, não por achismo.',
    features: ['Google & Meta Ads', 'Pixels e tags', 'Funis automatizados', 'Testes A/B'],
    icon: TrendingUp,
    accent: '#7cf5ff',
    glow: 'rgba(124,245,255,0.15)',
    span: 'lg:col-span-6',
    wide: true,
  },
];

export const Services = () => {
  return (
    <section
      id="servicos"
      className="relative scroll-mt-24 bg-[#08080a] px-5 py-28 text-white sm:px-8 sm:py-36"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-6xl">
        <header className="reveal mb-16 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.2em] text-[#c6ff3d]">
              (01) — O que fazemos
            </p>
            <h2
              id="services-heading"
              className="text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1] tracking-[-0.04em]"
            >
              Tecnologia e marketing{' '}
              <span className="font-display italic text-white/50">no mesmo time.</span>
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-white/50 lg:justify-self-end">
            Do software sob medida à atração de clientes qualificados. Conectamos
            sua marca ao ecossistema digital ideal — sem precisar de cinco
            fornecedores diferentes.
          </p>
        </header>

        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((s) => (
            <li key={s.id} className={`reveal ${s.span}`}>
              <SpotlightCard glow={s.glow} className="h-full">
                <article
                  className={`flex h-full flex-col p-7 sm:p-9 ${
                    s.wide ? 'lg:flex-row lg:items-center lg:gap-12' : ''
                  }`}
                >
                  <div className={s.wide ? 'lg:flex-1' : 'flex-1'}>
                    <div className="mb-8 flex items-center justify-between">
                      <span
                        className="flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-500 group-hover/spot:rotate-[-8deg] group-hover/spot:scale-110"
                        style={{ background: `${s.accent}1a`, color: s.accent }}
                        aria-hidden="true"
                      >
                        <s.icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full border border-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-white/50">
                        {s.tag}
                      </span>
                    </div>

                    <h3
                      className={`mb-4 font-semibold tracking-[-0.03em] ${
                        s.featured ? 'text-4xl sm:text-5xl' : 'text-2xl'
                      }`}
                    >
                      {s.title}
                    </h3>
                    <p
                      className={`leading-relaxed text-white/55 ${
                        s.featured ? 'max-w-md text-lg' : 'text-[15px]'
                      }`}
                    >
                      {s.description}
                    </p>
                  </div>

                  {s.featured && (
                    <div
                      aria-hidden="true"
                      className="relative my-10 hidden h-44 overflow-hidden rounded-2xl border border-white/10 bg-black/40 lg:block"
                    >
                      {/* mini "browser" decorativo */}
                      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
                        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                        <span className="ml-3 h-4 w-40 rounded-full bg-white/5" />
                      </div>
                      <div className="grid grid-cols-3 gap-3 p-4">
                        <div className="col-span-2 space-y-2">
                          <div className="h-5 w-3/4 rounded bg-white/15" />
                          <div className="h-3 w-full rounded bg-white/5" />
                          <div className="h-3 w-5/6 rounded bg-white/5" />
                          <div className="mt-4 h-8 w-28 rounded-full bg-[#c6ff3d]/80" />
                        </div>
                        <div className="flex flex-col items-center justify-center rounded-xl border border-white/10">
                          <span className="text-3xl font-semibold text-[#c6ff3d]">98</span>
                          <span className="text-[10px] uppercase tracking-wider text-white/40">
                            Performance
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className={s.wide ? 'mt-8 lg:mt-0 lg:w-[45%]' : 'mt-8'}>
                    <ul className="mb-8 flex flex-wrap gap-2">
                      {s.features.map((f) => (
                        <li
                          key={f}
                          className="rounded-full bg-white/[0.05] px-3 py-1.5 text-xs text-white/60"
                        >
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/services#${s.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors"
                      style={{ color: s.accent }}
                      aria-label={`Saber mais sobre ${s.title}`}
                    >
                      Saber mais
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover/spot:-translate-y-0.5 group-hover/spot:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              </SpotlightCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
