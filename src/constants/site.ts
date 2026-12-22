/**
 * Endereço público do site, usado em SEO, sitemap, robots e imagens de compartilhamento.
 *
 * Ao renovar/adicionar um domínio próprio, troque PRODUCTION_URL abaixo
 * (ou defina NEXT_PUBLIC_SITE_URL nas variáveis de ambiente da Vercel).
 */
const PRODUCTION_URL = 'https://eleven-website-juniorlevenhagen-gmailcoms-projects.vercel.app';

const resolveSiteUrl = () => {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return process.env.NODE_ENV === 'production' ? PRODUCTION_URL : 'http://localhost:3000';
};

export const SITE_URL = resolveSiteUrl().replace(/\/+$/, '');

export const OG_IMAGE = '/images/logos/og-image.png';
