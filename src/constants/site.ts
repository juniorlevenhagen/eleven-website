/**
 * Endereço público do site, usado em SEO, sitemap e imagens de compartilhamento.
 *
 * Ordem de prioridade:
 * 1. NEXT_PUBLIC_SITE_URL — defina na Vercel para forçar um endereço (ex.: https://elevenweb.dev)
 * 2. VERCEL_PROJECT_PRODUCTION_URL — preenchido automaticamente pela Vercel com o
 *    domínio de produção (o .vercel.app hoje; o domínio próprio quando for adicionado)
 * 3. localhost, em desenvolvimento
 */
const fromEnv =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000');

export const SITE_URL = fromEnv.replace(/\/+$/, '');

export const OG_IMAGE = '/images/logos/og-image.png';
