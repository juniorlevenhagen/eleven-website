import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Calendar, Clock, User, ArrowLeft } from 'lucide-react';
import { PageShell } from '@/components/Layout/PageShell';
import { OG_IMAGE } from '@/constants/site';
import { formatBlogDate, getAccentForCategory, getBlogPostBySlug } from '@/lib/blog';
import { parseMarkdown } from '@/lib/utils';

type PageParams = {
  params: Promise<{ slug: string }>;
};

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return { title: 'Artigo não encontrado' };
  }

  const ogImage =
    post.coverImage || OG_IMAGE;

  return {
    title: `${post.title} | Blog Eleven`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      images: [
        {
          url: ogImage,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [ogImage],
    },
  };
}

export default async function BlogPostPage({ params }: PageParams) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const publishedLabel = formatBlogDate(post.publishedAt);

  const accent = getAccentForCategory(post.category);
  const hasImage = (text?: string) => !!text && /!\[.*?\]\(.*?\)/.test(text);

  // O conteúdo vem do Airtable como texto simples: "---" vira divisor e
  // linhas curtas como "1. Título" viram subtítulos.
  const renderParagraph = (paragraph: string, key: string) => {
    const text = paragraph.trim();
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(text)) {
      return <hr key={key} className="border-white/10" />;
    }
    if (/^\d+\.\s/.test(text) && text.length <= 90 && !/[.!?]$/.test(text)) {
      return (
        <h3 key={key} className="pt-4 text-2xl font-semibold tracking-[-0.02em] text-white">
          {parseMarkdown(text)}
        </h3>
      );
    }
    return hasImage(text) ? (
      <div key={key}>{parseMarkdown(text)}</div>
    ) : (
      <p key={key}>{parseMarkdown(text)}</p>
    );
  };

  // Insights às vezes chegam num bloco só ("1. ... 2. ... 3. ...")
  const takeaways = post.keyTakeaways
    .flatMap((item) => item.split(/\s+(?=\d+\.\s)/))
    .map((item) => item.replace(/^\d+\.\s*/, '').trim())
    .filter(Boolean);

  return (
    <PageShell>
      <article>
        <header className="bg-noise relative overflow-hidden px-5 pb-14 pt-36 sm:px-8 sm:pt-44">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_20%,transparent_75%)]" />
            <div
              className="animate-orb absolute -left-40 -top-40 h-[30rem] w-[30rem] rounded-full opacity-[0.12] blur-[120px]"
              style={{ background: accent }}
            />
          </div>
          <div className="relative mx-auto max-w-4xl">
            <Link
              href="/blog"
              className="animate-rise mb-10 inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar para o blog
            </Link>
            <div className="animate-rise mb-6 flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.15em]">
              <span className="rounded-full px-3 py-1.5 text-black" style={{ background: accent }}>
                {post.category}
              </span>
            </div>
            <h1
              className="animate-rise text-[clamp(2.25rem,5.5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.045em]"
              style={{ animationDelay: '80ms' }}
            >
              {post.title}
            </h1>
            <p
              className="animate-rise mt-8 max-w-2xl text-lg leading-relaxed text-white/55 sm:text-xl"
              style={{ animationDelay: '160ms' }}
            >
              {post.excerpt}
            </p>
            <div
              className="animate-rise mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm text-white/45"
              style={{ animationDelay: '240ms' }}
            >
              <span className="flex items-center gap-2">
                <User className="h-4 w-4" aria-hidden="true" />
                {post.author}
              </span>
              {publishedLabel && (
                <span className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  {publishedLabel}
                </span>
              )}
              {post.readTime && (
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  {post.readTime}
                </span>
              )}
            </div>
          </div>
        </header>

        {post.coverImage && (
          <div className="px-5 pb-6 sm:px-8">
            <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-white/10">
              {/* eslint-disable-next-line @next/next/no-img-element -- imagem vem do Airtable (domínio externo variável) */}
              <img
                src={post.coverImage}
                alt={post.title}
                className="h-auto max-h-[520px] w-full object-cover"
              />
            </div>
          </div>
        )}

        <section className="px-5 py-16 sm:px-8 sm:py-24">
          <div
            className={`mx-auto flex flex-col gap-14 lg:flex-row ${
              takeaways.length > 0 ? 'max-w-5xl' : 'max-w-3xl'
            }`}
          >
            <div className="min-w-0 flex-1 space-y-10 text-lg leading-[1.85] text-white/70 [&_img]:rounded-2xl [&_strong]:text-white">
              {post.content.length > 0 && (
                <div className="space-y-6">
                  {post.content.map((paragraph, index) =>
                    renderParagraph(paragraph, `content-${index}`),
                  )}
                </div>
              )}

              {post.sections.length > 0 && (
                <div className="space-y-12">
                  {post.sections.map((section, index) => (
                    <div key={`section-${index}`} className="space-y-4">
                      {section.heading && (
                        <h2 className="text-3xl font-semibold leading-tight tracking-[-0.03em] text-white">
                          {section.heading}
                        </h2>
                      )}
                      {section.body && renderParagraph(section.body, `section-body-${index}`)}
                    </div>
                  ))}
                </div>
              )}

              {post.highlightedQuote?.text && (
                <blockquote className="border-l-2 py-2 pl-8" style={{ borderColor: accent }}>
                  <p className="font-display text-3xl italic leading-snug text-white">
                    “{post.highlightedQuote.text}”
                  </p>
                  {post.highlightedQuote.author && (
                    <footer className="mt-4 text-sm uppercase tracking-[0.2em] text-white/45">
                      {post.highlightedQuote.author}
                    </footer>
                  )}
                </blockquote>
              )}
            </div>

            {takeaways.length > 0 && (
              <aside className="w-full self-start rounded-3xl border border-white/[0.08] bg-white/[0.025] p-8 lg:sticky lg:top-28 lg:max-w-sm">
                <h2
                  className="mb-6 text-xs font-medium uppercase tracking-[0.2em]"
                  style={{ color: accent }}
                >
                  Principais insights
                </h2>
                <ol className="space-y-4 text-[15px] leading-relaxed text-white/70">
                  {takeaways.map((item, index) => (
                    <li key={`takeaway-${index}`} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-[2px] w-3 flex-shrink-0"
                        style={{ background: accent }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </aside>
            )}
          </div>
        </section>
      </article>
    </PageShell>
  );
}
