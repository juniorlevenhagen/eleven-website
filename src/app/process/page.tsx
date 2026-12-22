import { Metadata } from 'next';
import Link from 'next/link';
import {
  ClipboardCheck,
  MessageSquare,
  Code,
  Rocket,
  Settings,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';
import { PageShell } from '@/components/Layout/PageShell';
import { PageHero, Accent } from '@/components/Layout/PageHero';
import { ui } from '@/components/Layout/ui';

export const metadata: Metadata = {
  title: 'Como Trabalhamos | Metodologia Eleven — Soluções Digitais',
  description:
    'Conheça nossa metodologia de desenvolvimento web em 6 etapas: planejamento, design, desenvolvimento, testes, lançamento e suporte.',
  alternates: { canonical: '/process' },
};

const processSteps = [
  {
    icon: ClipboardCheck,
    title: 'Planejamento',
    description:
      'Entendemos suas necessidades e objetivos para criar a melhor estratégia digital.',
    details: [
      'Análise de requisitos',
      'Definição de escopo',
      'Planejamento de funcionalidades',
      'Cronograma inicial',
    ],
  },
  {
    icon: MessageSquare,
    title: 'Design',
    description:
      'Criamos uma experiência visual única e alinhada com sua marca.',
    details: [
      'Wireframes e protótipos',
      'Design responsivo',
      'Identidade visual',
      'Aprovação do cliente',
    ],
  },
  {
    icon: Code,
    title: 'Desenvolvimento',
    description:
      'Implementamos todas as funcionalidades com as melhores tecnologias.',
    details: [
      'Desenvolvimento front-end',
      'Desenvolvimento back-end',
      'Integrações necessárias',
      'Testes contínuos',
    ],
  },
  {
    icon: Settings,
    title: 'Testes',
    description:
      'Garantimos que tudo funcione perfeitamente em todos os dispositivos.',
    details: [
      'Testes de usabilidade',
      'Testes de performance',
      'Testes de segurança',
      'Correções e ajustes',
    ],
  },
  {
    icon: Rocket,
    title: 'Lançamento',
    description:
      'Colocamos seu site no ar com toda a infraestrutura necessária.',
    details: [
      'Configuração de servidor',
      'Deploy do site',
      'Configuração de domínio',
      'Monitoramento inicial',
    ],
  },
  {
    icon: CheckCircle,
    title: 'Suporte',
    description:
      'Oferecemos suporte contínuo para garantir o melhor funcionamento.',
    details: [
      'Suporte técnico',
      'Atualizações de segurança',
      'Backup regular',
      'Monitoramento 24/7',
    ],
  },
];

const DELIVERY = [
  { label: 'Landing Page', value: '7–10 dias' },
  { label: 'Site Institucional', value: '15–20 dias' },
  { label: 'E-commerce', value: '30–45 dias' },
];

export default function ProcessPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Como trabalhamos"
        title={
          <>
            Um processo <Accent>claro</Accent> do briefing ao lançamento.
          </>
        }
        description="Uma metodologia transparente em 6 etapas para entregar projetos de qualidade — você acompanha cada passo."
      />

      <section className="px-5 pb-24 sm:px-8 sm:pb-32" aria-label="Etapas do processo">
        <ol className="mx-auto max-w-6xl border-t border-white/10">
          {processSteps.map((step, index) => (
            <li
              key={step.title}
              className="reveal group grid gap-6 border-b border-white/10 py-10 sm:grid-cols-[7rem_1fr] lg:grid-cols-[7rem_1fr_1fr] lg:gap-12 lg:py-14"
            >
              <span className="font-display text-5xl italic text-white/20 transition-colors duration-500 group-hover:text-[#c6ff3d]">
                0{index + 1}
              </span>
              <div>
                <div className="mb-4 flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/[0.05] text-[#c6ff3d] transition-transform duration-500 group-hover:rotate-[-8deg]"
                  >
                    <step.icon className="h-5 w-5" />
                  </span>
                  <h2 className="text-3xl font-semibold tracking-[-0.03em]">{step.title}</h2>
                </div>
                <p className="max-w-md text-lg leading-relaxed text-white/55">{step.description}</p>
              </div>
              <ul className="grid gap-2 sm:col-start-2 sm:grid-cols-2 lg:col-start-auto lg:grid-cols-1 lg:self-center">
                {step.details.map((detail) => (
                  <li key={detail} className="flex items-center gap-3 text-white/70">
                    <span aria-hidden="true" className="h-[2px] w-3 bg-[#c6ff3d]" />
                    {detail}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section
        className="rounded-t-[2.5rem] bg-[#f4f4ef] px-5 py-24 text-[#08080a] sm:rounded-t-[4rem] sm:px-8 sm:py-32"
        aria-labelledby="delivery-heading"
      >
        <div className="mx-auto max-w-6xl">
          <header className="reveal mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="mb-5 text-sm font-medium uppercase tracking-[0.2em] text-black/45">
                Prazos
              </p>
              <h2 id="delivery-heading" className={ui.h2}>
                Tempo médio de <span className="font-display italic text-black/45">entrega.</span>
              </h2>
            </div>
            <Link href="/start" className={ui.btnDark}>
              Começar meu projeto
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </header>
          <dl className="grid gap-px overflow-hidden rounded-3xl border border-black/10 bg-black/10 sm:grid-cols-3">
            {DELIVERY.map((d) => (
              <div key={d.label} className="reveal bg-[#f4f4ef] p-8">
                <dt className="mb-3 text-xs uppercase tracking-wider text-black/45">{d.label}</dt>
                <dd className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">{d.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </PageShell>
  );
}
