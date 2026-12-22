# Eleven — Soluções Digitais

Site institucional da Eleven ([elevenweb.dev](https://elevenweb.dev)), feito com Next.js 15, React 19 e Tailwind CSS 4.

## Rodando localmente

```bash
bun install
bun dev        # http://localhost:3000
bun run build  # build de produção (inclui lint e checagem de tipos)
```

O blog e os formulários usam o Airtable. Crie um `.env.local` com:

```
AIRTABLE_API_KEY=...
AIRTABLE_BASE_ID=...
AIRTABLE_BLOG=...        # tabela dos posts
```

## Estrutura

| Pasta | O que tem |
| --- | --- |
| `src/app/` | Páginas (home, serviços, sobre, blog, contato, start, FAQ, processo, legais) e rotas de API |
| `src/components/Layout/` | `PageShell` (estrutura padrão de toda página), `PageHero` (cabeçalho das páginas internas) e `ui.ts` (classes de botão, card e input) |
| `src/components/Effects/` | Efeitos visuais: spotlight nos cards, contador animado, marquee, barra de progresso |
| `src/constants/contact.ts` | E-mail, WhatsApp e cidade — altere aqui e o site inteiro atualiza |
| `src/constants/site.ts` | Endereço público do site (SEO, sitemap, robots, imagens de compartilhamento) — detectado automaticamente na Vercel |
| `src/constants/paths.ts` | Caminhos do logo |
| `public/images/logos/` | Logo oficial em SVG (`eleven-logo-white.svg`, `eleven-logo-dark.svg`, `eleven-symbol.svg`) |

## Padrões visuais

- Fundo `#08080a`, seções claras em `#f4f4ef`, destaque verde-limão `#c6ff3d`.
- Fontes: Geist (texto) e Instrument Serif itálico (palavras de destaque, via `<Accent>`).
- Nova página: envolva em `<PageShell>`, abra com `<PageHero>` e use as classes de `ui.ts`.
- Animação de entrada ao rolar: adicione a classe `reveal` (CSS puro, respeita "reduzir movimento").

## Domínio

O site não tem endereço fixo no código. Na Vercel, ele usa o domínio de produção do projeto
(`VERCEL_PROJECT_PRODUCTION_URL`). Ao adicionar um domínio próprio em Settings → Domains,
o próximo deploy já passa a usá-lo. Para forçar um endereço, defina `NEXT_PUBLIC_SITE_URL`.

## Painel do blog

`/admin` só abre em `localhost` — usado para criar posts no Airtable.
