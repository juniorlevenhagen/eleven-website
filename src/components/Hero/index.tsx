'use client';

import Link from 'next/link';
import { useRef, type MouseEvent } from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';

export const Hero = () => {
  const ref = useRef<HTMLElement>(null);

  // brilho que segue o cursor
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--hx', `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty('--hy', `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      className="bg-noise relative flex min-h-[min(100svh,64rem)] flex-col justify-end overflow-hidden bg-[#08080a] px-5 pb-10 pt-32 text-white sm:px-8"
      aria-labelledby="hero-title"
    >
      {/* fundo: grade + orbs + spotlight */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_30%,#000_30%,transparent_80%)]" />
        <div className="animate-orb absolute -left-[10%] top-[5%] h-[38rem] w-[38rem] rounded-full bg-[#c6ff3d]/[0.13] blur-[120px]" />
        <div
          className="animate-orb absolute -right-[10%] top-[25%] h-[34rem] w-[34rem] rounded-full bg-[#7c5cff]/20 blur-[120px]"
          style={{ animationDelay: '-7s' }}
        />
        <div
          className="absolute inset-0 transition-opacity duration-700"
          style={{
            background:
              'radial-gradient(600px circle at var(--hx, 50%) var(--hy, 40%), rgba(255,255,255,0.07), transparent 60%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="animate-rise mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-2 pr-4 text-xs font-medium text-white/70 backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c6ff3d] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#c6ff3d]" />
          </span>
          Agenda 2027 aberta — vagas limitadas
        </div>

        <h1
          id="hero-title"
          className="animate-rise text-[clamp(2.6rem,5.6vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
          style={{ animationDelay: '80ms' }}
        >
          <span className="block sm:whitespace-nowrap">
            Criação de sites que{' '}
            <span className="font-display text-shimmer pr-1 text-[1.12em] italic tracking-[-0.02em]">vendem</span>
          </span>
          <span className="block sm:whitespace-nowrap">
            e sistemas que{' '}
            <span className="font-display text-[1.12em] italic tracking-[-0.02em] text-white/45">escalam.</span>
          </span>
        </h1>

        <div
          className="animate-rise mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between"
          style={{ animationDelay: '180ms' }}
        >
          <p className="max-w-md text-lg leading-relaxed text-white/55">
            Sites profissionais, apps, CRMs e marketing de performance — um só
            time desenhando o ecossistema digital que transforma visitas em
            faturamento.
          </p>

          <div className="flex flex-wrap gap-3" role="group" aria-label="Ações principais">
            <Link
              href="/start"
              className="group inline-flex items-center gap-2 rounded-full bg-[#c6ff3d] px-7 py-4 font-semibold text-black shadow-[0_0_0_0_rgba(198,255,61,0.5)] transition-all duration-300 hover:shadow-[0_0_40px_4px_rgba(198,255,61,0.35)]"
            >
              Começar projeto
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-4 font-semibold text-white/80 transition-colors hover:border-white/40 hover:text-white"
            >
              Ver serviços
            </Link>
          </div>
        </div>

        {/* prova social */}
        <div
          className="animate-rise mt-16 flex items-center justify-between border-t border-white/10 pt-6 text-sm text-white/45"
          style={{ animationDelay: '280ms' }}
        >
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2" aria-hidden="true">
              {['CM', 'RP', 'FO', 'JL'].map((i, idx) => (
                <span
                  key={i}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#08080a] text-[10px] font-bold text-black"
                  style={{ background: ['#c6ff3d', '#7cf5ff', '#a78bfa', '#ffffff'][idx] }}
                >
                  {i}
                </span>
              ))}
            </div>
            <p>
              <strong className="font-semibold text-white">+50 clientes</strong> em 15 setores
            </p>
          </div>
          <a
            href="#servicos"
            className="hidden items-center gap-2 transition-colors hover:text-white sm:flex"
          >
            Role para explorar
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
};
