import type { ReactNode } from 'react';

type Props = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  align?: 'left' | 'center';
};

/** Cabeçalho padrão das páginas internas. */
export function PageHero({ eyebrow, title, description, children, align = 'left' }: Props) {
  const center = align === 'center';
  return (
    <section className="bg-noise relative overflow-hidden px-5 pb-16 pt-36 sm:px-8 sm:pb-24 sm:pt-44">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_20%,transparent_75%)]" />
        <div className="animate-orb absolute -left-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-[#c6ff3d]/[0.09] blur-[120px]" />
        <div
          className="animate-orb absolute -right-40 top-0 h-[26rem] w-[26rem] rounded-full bg-[#7c5cff]/15 blur-[120px]"
          style={{ animationDelay: '-7s' }}
        />
      </div>
      <div className={`relative mx-auto max-w-6xl ${center ? 'text-center' : ''}`}>
        <p className="animate-rise mb-6 text-sm font-medium uppercase tracking-[0.2em] text-[#c6ff3d]">
          {eyebrow}
        </p>
        <h1
          className={`animate-rise text-[clamp(2.5rem,6.5vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.045em] ${
            center ? 'mx-auto max-w-4xl' : 'max-w-4xl'
          }`}
          style={{ animationDelay: '80ms' }}
        >
          {title}
        </h1>
        {description && (
          <p
            className={`animate-rise mt-8 max-w-2xl text-lg leading-relaxed text-white/55 ${
              center ? 'mx-auto' : ''
            }`}
            style={{ animationDelay: '160ms' }}
          >
            {description}
          </p>
        )}
        {children && (
          <div className="animate-rise mt-10" style={{ animationDelay: '240ms' }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

/** Palavra de destaque em serif itálico, usada nos títulos. */
export function Accent({ children, muted = false }: { children: ReactNode; muted?: boolean }) {
  return (
    <span
      className={`font-display italic tracking-[-0.02em] ${muted ? 'text-white/45' : 'text-shimmer'}`}
    >
      {children}
    </span>
  );
}
