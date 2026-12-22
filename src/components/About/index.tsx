import { CountUp } from '@/components/Effects/CountUp';

const STATS = [
  { to: 50, prefix: '+', suffix: '', label: 'Projetos entregues' },
  { to: 15, prefix: '', suffix: '+', label: 'Setores atendidos' },
  { to: 100, prefix: '', suffix: '%', label: 'Satisfação' },
  { to: 2020, prefix: '', suffix: '', label: 'Criando desde', plain: true },
];

export const About = () => {
  return (
    <section
      className="bg-[#f4f4ef] px-5 pb-28 text-[#08080a] sm:px-8 sm:pb-36"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="reveal relative overflow-hidden rounded-[2rem] bg-[#08080a] p-8 text-white sm:rounded-[3rem] sm:p-14">
          <div
            aria-hidden="true"
            className="animate-spin-slow pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full opacity-40 blur-3xl"
            style={{
              background:
                'conic-gradient(from 0deg, #c6ff3d, #7cf5ff, #a78bfa, transparent, #c6ff3d)',
            }}
          />

          <div className="relative grid gap-12 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <p className="mb-5 text-sm font-medium uppercase tracking-[0.2em] text-[#c6ff3d]">
                (03) — Quem somos
              </p>
              <h2
                id="about-heading"
                className="mb-8 text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.04em]"
              >
                Inovação &{' '}
                <span className="font-display italic text-white/50">excelência</span> —
                transformando ideias em experiências digitais.
              </h2>
              <div className="max-w-xl space-y-4 text-white/55">
                <p>
                  Somos uma equipe apaixonada por criar soluções digitais que
                  transformam negócios e impulsionam resultados. Nossa missão é
                  entregar projetos de alta qualidade que superam as expectativas.
                </p>
                <p>
                  Combinamos tecnologia de ponta com design criativo para criar
                  experiências digitais memoráveis.
                </p>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-px self-end overflow-hidden rounded-3xl border border-white/10 bg-white/10">
              {STATS.map((s) => (
                <div key={s.label} className="bg-[#0d0d10] p-6 sm:p-8">
                  <dt className="mb-2 text-xs uppercase tracking-wider text-white/40">
                    {s.label}
                  </dt>
                  <dd className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                    {s.plain ? (
                      s.to
                    ) : (
                      <CountUp to={s.to} prefix={s.prefix} suffix={s.suffix} />
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};
