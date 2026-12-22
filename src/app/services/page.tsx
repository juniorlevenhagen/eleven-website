import { Metadata } from 'next';
import Link from 'next/link';
import {
  Workflow,
  Globe,
  Smartphone,
  TrendingUp,
  Check,
  ArrowRight,
  ArrowUpRight,
  Settings,
} from 'lucide-react';
import { PageShell } from '@/components/Layout/PageShell';
import { PageHero, Accent } from '@/components/Layout/PageHero';
import { SpotlightCard } from '@/components/Effects/SpotlightCard';
import { ui } from '@/components/Layout/ui';

export const metadata: Metadata = {
  title: 'Nossos Serviços | Eleven — CRM, Sites, Apps e Marketing Digital',
  description:
    'Desenvolvemos ecossistemas digitais de alta performance: criação de sites profissionais, aplicativos web/mobile (SaaS), automação de CRM e marketing de crescimento.',
  keywords: [
    'desenvolvimento de aplicativos',
    'criação de sites profissionais',
    'CRM sob medida',
    'automação de marketing',
    'agência de growth',
    'tráfego pago Google Ads',
    'tráfego pago Meta Ads',
    'consultoria SEO',
    'Eleven soluções digitais',
  ],
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Nossos Serviços | Eleven — CRM, Sites, Apps e Marketing Digital',
    description:
      'Desenvolvemos ecossistemas digitais de alta performance: criação de sites profissionais, aplicativos web/mobile (SaaS), automação de CRM e marketing de crescimento.',
    url: 'https://elevenweb.dev/services',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nossos Serviços | Eleven — CRM, Sites, Apps e Marketing Digital',
    description:
      'Desenvolvemos ecossistemas digitais de alta performance: criação de sites profissionais, aplicativos web/mobile (SaaS), automação de CRM e marketing de crescimento.',
  },
};

const servicesList = [
  {
    id: 'crm',
    name: 'CRM & Automações',
    tagline: 'Eficiência Operacional',
    description: 'Centralize dados de clientes, integre canais de atendimento e elimine tarefas manuais repetitivas para otimizar o tempo e as vendas de sua equipe.',
    icon: Workflow,
    accent: '#ffb547',
    glow: 'rgba(255,181,71,0.14)',
    features: [
      'Integração e parametrização de HubSpot & Salesforce',
      'Configuração de funis de vendas e réguas automáticas',
      'Automação de alertas, mensagens de WhatsApp e E-mails',
      'Dashboards comerciais em tempo real para tomada de decisão',
      'Integração de APIs de pagamento, checkout e faturamento',
      'Treinamento e onboarding completo para equipes comerciais',
    ],
    tech: ['HubSpot', 'Salesforce', 'n8n', 'Zapier', 'ActiveCampaign'],
  },
  {
    id: 'sites',
    name: 'Sites & Landing Pages',
    tagline: 'Alta Conversão',
    description: 'Criação de sites corporativos e páginas de vendas ultra-rápidas. Foco total em design premium, velocidade de carregamento e otimização para SEO.',
    icon: Globe,
    accent: '#c6ff3d',
    glow: 'rgba(198,255,61,0.14)',
    features: [
      'Sites construídos em React/Next.js de alta performance',
      'Otimização Core Web Vitals (Pontuações nota máxima no PageSpeed)',
      'SEO Técnico avançado para ranqueamento na primeira página',
      'Copywriting estratégico voltado para captação de leads',
      'Configuração profissional de Analytics, GTM e tags de conversão',
      'Gestores de Conteúdo (CMS) fáceis e intuitivos de atualizar',
    ],
    tech: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript', 'Prismic / WordPress'],
  },
  {
    id: 'apps',
    name: 'Aplicativos & Sistemas SaaS',
    tagline: 'Inovação & Escala',
    description: 'Desenvolvimento de softwares sob medida, plataformas web robustas e aplicativos mobile. Arquitetura moderna pronta para suportar milhares de usuários.',
    icon: Smartphone,
    accent: '#a78bfa',
    glow: 'rgba(167,139,250,0.16)',
    features: [
      'Sistemas Web (SaaS) com controle de assinaturas e acessos',
      'Aplicativos móveis iOS e Android híbridos (alto desempenho)',
      'Arquiteturas Cloud modernas (AWS, Vercel, Supabase)',
      'Portais do cliente exclusivos, dashboards e áreas de membros',
      'Desenvolvimento de APIs REST ou GraphQL robustas',
      'Prototipagem de telas (Figma UX/UI) antes da codificação',
    ],
    tech: ['React Native', 'Node.js', 'PostgreSQL', 'Vite', 'GraphQL'],
  },
  {
    id: 'marketing',
    name: 'Marketing Digital & Growth',
    tagline: 'Tráfego Pago & ROI',
    description: 'Campanhas inteligentes focadas na atração de leads qualificados. Gerenciamento profissional de anúncios com análise diária de métricas.',
    icon: TrendingUp,
    accent: '#7cf5ff',
    glow: 'rgba(124,245,255,0.14)',
    features: [
      'Gestão de tráfego pago no Google Ads (Busca, YouTube, Display)',
      'Gestão de tráfego pago no Meta Ads (Instagram e Facebook)',
      'Instalação de rastreamento profissional (Pixel, CAPI e UTMs)',
      'Estratégias de Inbound Marketing e automação de nutrição',
      'Relatórios transparentes de ROI (Retorno sobre Investimento)',
      'Otimização de taxa de conversão (CRO) e testes A/B',
    ],
    tech: ['Google Ads', 'Meta Ads', 'GA4', 'GTM', 'RD Station'],
  },
];

const ENGAGEMENT = [
  {
    icon: Settings,
    title: 'Projetos customizados',
    subtitle: 'Escopo fechado',
    description:
      'Ideal para o desenvolvimento do zero de Sites Institucionais, Landing Pages, novos Aplicativos Web/Mobile ou implantações completas de CRM.',
    items: [
      'Cronograma e prazo de entrega definidos',
      'Protótipo navegável aprovado antes da programação',
      'Garantia de 3 meses pós-lançamento e suporte gratuito',
      'Pagamento facilitado por marcos de entrega (milestones)',
    ],
    cta: 'Iniciar projeto',
    accent: '#c6ff3d',
    glow: 'rgba(198,255,61,0.14)',
  },
  {
    icon: TrendingUp,
    title: 'Retainer mensal',
    subtitle: 'Growth & evolução',
    description:
      'Ideal para campanhas de Marketing Digital contínuas, otimizações recorrentes de SEO, evolução de sistemas SaaS e suporte sob demanda.',
    items: [
      'Squad dedicada com horas contratadas por mês',
      'Reuniões de alinhamento e reports semanais de ROI',
      'Flexibilidade para ajustar prioridades a qualquer momento',
      'Sem multa rescisória após o período mínimo de maturação',
    ],
    cta: 'Contratar retainer',
    accent: '#7cf5ff',
    glow: 'rgba(124,245,255,0.14)',
  },
];

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Nossas frentes de atuação"
        title={
          <>
            Soluções modernas para <Accent>otimizar</Accent> e escalar seu negócio.
          </>
        }
        description="Desenvolvemos softwares sob medida, integramos automações de CRM inteligentes e estruturamos funis de marketing digital focados no seu faturamento."
      >
        <nav aria-label="Ir para o serviço" className="flex flex-wrap gap-2">
          {servicesList.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/70 transition-colors hover:border-white/30 hover:text-white"
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.accent }} />
              {s.name}
            </a>
          ))}
        </nav>
      </PageHero>

      {/* Serviços detalhados */}
      <div className="space-y-4 px-5 pb-24 sm:px-8 sm:pb-32">
        {servicesList.map((service, index) => {
          const Icon = service.icon;
          return (
            <section
              key={service.id}
              id={service.id}
              aria-labelledby={`${service.id}-title`}
              className="reveal mx-auto max-w-6xl scroll-mt-28"
            >
              <SpotlightCard glow={service.glow}>
                <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-12 lg:gap-12">
                  <div className="flex flex-col lg:col-span-5">
                    <div className="mb-8 flex items-center justify-between">
                      <span
                        aria-hidden="true"
                        className="flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-500 group-hover/spot:rotate-[-8deg] group-hover/spot:scale-110"
                        style={{ background: `${service.accent}1a`, color: service.accent }}
                      >
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="font-display text-4xl italic text-white/20">
                        0{index + 1}
                      </span>
                    </div>
                    <p
                      className="mb-3 text-xs font-medium uppercase tracking-[0.2em]"
                      style={{ color: service.accent }}
                    >
                      {service.tagline}
                    </p>
                    <h2
                      id={`${service.id}-title`}
                      className="mb-5 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl"
                    >
                      {service.name}
                    </h2>
                    <p className="mb-10 text-lg leading-relaxed text-white/55">
                      {service.description}
                    </p>
                    <div className="mt-auto">
                      <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-white/35">
                        Tecnologias & ferramentas
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {service.tech.map((t) => (
                          <li
                            key={t}
                            className="rounded-full bg-white/[0.05] px-3 py-1.5 text-xs text-white/65"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-col rounded-2xl border border-white/[0.08] bg-black/30 p-6 sm:p-8 lg:col-span-7">
                    <h3 className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-white/45">
                      O que está incluso no escopo
                    </h3>
                    <ul className="grid gap-4 sm:grid-cols-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3 text-[15px] text-white/75">
                          <span
                            aria-hidden="true"
                            className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full"
                            style={{ background: service.accent, color: '#08080a' }}
                          >
                            <Check className="h-3 w-3" strokeWidth={3} />
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex flex-col gap-4 border-t border-white/[0.08] pt-6 sm:mt-10 sm:flex-row sm:items-center sm:justify-between">
                      <span className="text-sm text-white/40">
                        Desenvolvimento ágil com entrega planejada em etapas.
                      </span>
                      <Link href="/start" className={ui.btnPrimary}>
                        Solicitar proposta
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </section>
          );
        })}
      </div>

      {/* Modelos de engajamento */}
      <section
        className="rounded-t-[2.5rem] bg-[#f4f4ef] px-5 py-24 text-[#08080a] sm:rounded-t-[4rem] sm:px-8 sm:py-32"
        aria-labelledby="engagement-heading"
      >
        <div className="mx-auto max-w-6xl">
          <header className="reveal mb-14 max-w-3xl">
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.2em] text-black/45">
              Como cooperamos
            </p>
            <h2 id="engagement-heading" className={ui.h2}>
              Modelos de engajamento{' '}
              <span className="font-display italic text-black/45">flexíveis.</span>
            </h2>
            <p className="mt-6 text-lg text-black/55">
              Adaptamos nossa forma de trabalho de acordo com a maturidade e a necessidade técnica da
              sua empresa.
            </p>
          </header>

          <div className="grid gap-4 md:grid-cols-2">
            {ENGAGEMENT.map((m) => (
              <article
                key={m.title}
                className="reveal group flex flex-col rounded-[2rem] bg-[#08080a] p-8 text-white sm:p-10"
              >
                <div className="mb-8 flex items-center justify-between">
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{ background: `${m.accent}1a`, color: m.accent }}
                  >
                    <m.icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-white/50">
                    {m.subtitle}
                  </span>
                </div>
                <h3 className="mb-4 text-3xl font-semibold tracking-[-0.03em]">{m.title}</h3>
                <p className="mb-8 leading-relaxed text-white/55">{m.description}</p>
                <ul className="mb-10 space-y-3">
                  {m.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[15px] text-white/75">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full"
                        style={{ background: m.accent }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/start"
                  className="mt-auto inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-semibold text-black transition-transform hover:scale-[1.02]"
                  style={{ background: m.accent }}
                >
                  {m.cta}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>

          {/* Banner do processo */}
          <div className="reveal mt-4 flex flex-col items-start justify-between gap-8 rounded-[2rem] border border-black/10 p-8 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="mb-3 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
                Quer saber como entregamos com qualidade?
              </h2>
              <p className="text-black/55">
                Conheça nossa metodologia estruturada, desde o alinhamento da ideia inicial, passando
                pela prototipagem até o lançamento oficial e suporte contínuo.
              </p>
            </div>
            <Link href="/process" className={`${ui.btnDark} flex-shrink-0`}>
              Conhecer nosso processo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
