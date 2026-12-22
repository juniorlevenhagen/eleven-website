import { CheckCircle, Code, Headset, Shield } from 'lucide-react';

const whyChooseUs = [
  {
    title: 'Metodologia comprovada',
    description:
      'Processo de desenvolvimento estruturado em 6 etapas, garantindo qualidade e satisfação.',
    icon: CheckCircle,
  },
  {
    title: 'Tecnologias modernas',
    description:
      'Utilizamos as mais recentes tecnologias do mercado para garantir performance e segurança.',
    icon: Code,
  },
  {
    title: 'Suporte contínuo',
    description:
      'Suporte técnico e manutenção para garantir o funcionamento perfeito do seu projeto.',
    icon: Headset,
  },
  {
    title: 'Transparência total',
    description: 'Comunicação clara, prazos definidos e orçamentos sem surpresas.',
    icon: Shield,
  },
];

export const WhyChooseUs = () => {
  return (
    <section
      className="relative overflow-hidden rounded-t-[2.5rem] bg-[#f4f4ef] px-5 py-28 text-[#08080a] sm:rounded-t-[4rem] sm:px-8 sm:py-36"
      aria-labelledby="why-choose-heading"
    >
      <div className="mx-auto max-w-6xl">
        <header className="reveal mb-16 max-w-3xl">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.2em] text-black/45">
            (02) — Por que a Eleven
          </p>
          <h2
            id="why-choose-heading"
            className="text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1] tracking-[-0.04em]"
          >
            Compromisso com qualidade{' '}
            <span className="font-display italic text-black/45">e resultado.</span>
          </h2>
        </header>

        <ol className="border-t border-black/10" role="list">
          {whyChooseUs.map((item, index) => (
            <li
              key={item.title}
              className="reveal group grid grid-cols-[auto_1fr] items-start gap-x-6 gap-y-3 border-b border-black/10 py-8 transition-colors sm:grid-cols-[6rem_1fr_1.2fr_auto] sm:items-center sm:py-10"
            >
              <span className="font-display text-3xl italic text-black/30 transition-colors duration-300 group-hover:text-black sm:text-4xl">
                0{index + 1}
              </span>
              <h3 className="text-2xl font-semibold tracking-[-0.03em] transition-transform duration-500 group-hover:translate-x-2 sm:text-3xl">
                {item.title}
              </h3>
              <p className="col-start-2 leading-relaxed text-black/55 sm:col-start-auto">
                {item.description}
              </p>
              <span
                aria-hidden="true"
                className="hidden h-12 w-12 items-center justify-center rounded-full border border-black/10 transition-all duration-500 group-hover:rotate-[-12deg] group-hover:border-black group-hover:bg-[#c6ff3d] sm:flex"
              >
                <item.icon className="h-5 w-5" />
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
