import { Metadata } from 'next';
import Link from 'next/link';
import { Lightbulb, Star, Users, BookOpen, ArrowUpRight } from 'lucide-react';
import { PageShell } from '@/components/Layout/PageShell';
import { PageHero, Accent } from '@/components/Layout/PageHero';
import { SpotlightCard } from '@/components/Effects/SpotlightCard';
import { CountUp } from '@/components/Effects/CountUp';
import { ui } from '@/components/Layout/ui';

export const metadata: Metadata = {
  title: 'Sobre a Eleven — Soluções Digitais | Nossa História',
  description:
    'Conheça a Eleven — Soluções Digitais, nossa missão de transformar ideias em experiências digitais extraordinárias desde 2020.',
  alternates: { canonical: '/about' },
};

const VALUES = [
  {
    icon: Lightbulb,
    title: 'Inovação',
    description: 'Criatividade e inovação em cada projeto que desenvolvemos.',
    accent: '#c6ff3d',
    glow: 'rgba(198,255,61,0.14)',
  },
  {
    icon: Star,
    title: 'Excelência',
    description: 'Compromisso com a excelência e qualidade em tudo que fazemos.',
    accent: '#ffb547',
    glow: 'rgba(255,181,71,0.14)',
  },
  {
    icon: Users,
    title: 'Foco no cliente',
    description: 'Abordagem centrada nas necessidades e objetivos do cliente.',
    accent: '#7cf5ff',
    glow: 'rgba(124,245,255,0.14)',
  },
  {
    icon: BookOpen,
    title: 'Aprendizado',
    description: 'Aprendizado contínuo e melhoria constante.',
    accent: '#a78bfa',
    glow: 'rgba(167,139,250,0.16)',
  },
];

const STATS = [
  { to: 50, prefix: '+', suffix: '', label: 'Projetos entregues' },
  { to: 15, prefix: '', suffix: '+', label: 'Setores atendidos' },
  { to: 100, prefix: '', suffix: '%', label: 'Satisfação' },
];

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Sobre nós"
        title={
          <>
            Tecnologia com <Accent>propósito</Accent>, feita por gente.
          </>
        }
        description="Conheça nossa história e os valores que nos guiam desde o primeiro projeto."
      />

      {/* História e missão */}
      <section className="rounded-t-[2.5rem] bg-[#f4f4ef] px-5 py-24 text-[#08080a] sm:rounded-t-[4rem] sm:px-8 sm:py-32">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2">
          <div className="reveal">
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.2em] text-black/45">
              (01) — Nossa história
            </p>
            <h2 className={`${ui.h2} mb-8`}>
              Nascemos para <span className="font-display italic text-black/45">simplificar</span> o
              digital.
            </h2>
            <p className="text-lg leading-relaxed text-black/60">
              Fundada em 2019, a Eleven — Soluções Digitais tem estado na vanguarda da inovação
              digital, ajudando empresas a transformar sua presença online e alcançar seus objetivos
              digitais.
            </p>
          </div>
          <div className="reveal lg:pt-24">
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.2em] text-black/45">
              (02) — Nossa missão
            </p>
            <p className="font-display text-[clamp(1.75rem,3vw,2.5rem)] italic leading-[1.2] text-black/80">
              “Entregar soluções web excepcionais que impulsionam o crescimento dos negócios e criam
              experiências digitais significativas para nossos clientes.”
            </p>
          </div>
        </div>

        <dl className="mx-auto mt-24 grid max-w-6xl grid-cols-1 gap-px overflow-hidden rounded-3xl border border-black/10 bg-black/10 sm:grid-cols-3">
          {STATS.map((s) => (
            <div key={s.label} className="reveal bg-[#f4f4ef] p-8">
              <dt className="mb-2 text-xs uppercase tracking-wider text-black/45">{s.label}</dt>
              <dd className="text-5xl font-semibold tracking-[-0.04em]">
                <CountUp to={s.to} prefix={s.prefix} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Valores */}
      <section className="px-5 py-24 sm:px-8 sm:py-32" aria-labelledby="values-heading">
        <div className="mx-auto max-w-6xl">
          <header className="reveal mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className={`${ui.eyebrow} mb-5`}>(03) — Nossos valores</p>
              <h2 id="values-heading" className={ui.h2}>
                O que nos <Accent muted>move.</Accent>
              </h2>
            </div>
            <Link href="/process" className={ui.btnGhost}>
              Como trabalhamos
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </header>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <li key={v.title} className="reveal">
                <SpotlightCard glow={v.glow} className="h-full">
                  <div className="flex h-full flex-col p-7">
                    <span
                      aria-hidden="true"
                      className="mb-10 flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-500 group-hover/spot:rotate-[-8deg] group-hover/spot:scale-110"
                      style={{ background: `${v.accent}1a`, color: v.accent }}
                    >
                      <v.icon className="h-5 w-5" />
                    </span>
                    <h3 className="mb-3 text-xl font-semibold tracking-[-0.02em]">{v.title}</h3>
                    <p className="text-[15px] leading-relaxed text-white/55">{v.description}</p>
                  </div>
                </SpotlightCard>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
