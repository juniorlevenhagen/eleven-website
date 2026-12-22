/**
 * Classes compartilhadas do design system Eleven 2027.
 * Use estas constantes em vez de repetir estilos de botão/card/input.
 */
export const ui = {
  btnPrimary:
    'group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#c6ff3d] px-7 py-3.5 font-semibold text-black transition-all duration-300 hover:shadow-[0_0_40px_4px_rgba(198,255,61,0.3)] disabled:cursor-not-allowed disabled:opacity-50',
  btnGhost:
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/15 px-7 py-3.5 font-semibold text-white/80 transition-colors hover:border-white/40 hover:text-white',
  btnDark:
    'group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#08080a] px-7 py-3.5 font-semibold text-white transition-transform hover:scale-[1.02]',
  card: 'rounded-3xl border border-white/[0.08] bg-white/[0.025]',
  eyebrow: 'text-sm font-medium uppercase tracking-[0.2em] text-[#c6ff3d]',
  h2: 'text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.04em]',
  label: 'mb-2 block text-sm font-medium text-white/70',
  input:
    'w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-white placeholder:text-white/30 transition-colors focus:border-[#c6ff3d]/60 focus:bg-white/[0.06] focus:outline-none',
} as const;
