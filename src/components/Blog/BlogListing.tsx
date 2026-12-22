"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Calendar, ArrowUpRight, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { PageShell } from "@/components/Layout/PageShell";
import { PageHero, Accent } from "@/components/Layout/PageHero";
import { SpotlightCard } from "@/components/Effects/SpotlightCard";
import { ui } from "@/components/Layout/ui";
import {
  BLOG_CATEGORIES,
  type BlogPostSummary,
  getAccentForCategory,
} from "@/lib/blog";

type BlogListingProps = {
  posts: BlogPostSummary[];
};

export function BlogListing({ posts }: BlogListingProps) {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [searchTerm, setSearchTerm] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<
    "idle" | "loading" | "success" | "error" | "already"
  >("idle");

  const filteredPosts = useMemo(() => {
    if (!posts.length) return [];

    const normalizedSearchTerm = searchTerm.trim().toLowerCase();
    const normalizedCategory = selectedCategory.trim();
    const showAll = normalizedCategory === "Todos";

    const filtered = posts.filter((post) => {
      const postCategory = post.category.trim().toLowerCase();
      const selectedCat = normalizedCategory.toLowerCase();
      const matchesCategory = showAll || postCategory === selectedCat;

      if (normalizedSearchTerm) {
        const matchesSearch =
          post.title.toLowerCase().includes(normalizedSearchTerm) ||
          post.excerpt.toLowerCase().includes(normalizedSearchTerm) ||
          postCategory.includes(normalizedSearchTerm) ||
          post.author.toLowerCase().includes(normalizedSearchTerm);

        return matchesCategory && matchesSearch;
      }

      return matchesCategory;
    });

    return [...filtered].sort(
      (a, b) => new Date(b.dateISO).getTime() - new Date(a.dateISO).getTime(),
    );
  }, [posts, searchTerm, selectedCategory]);

  const featuredPost = useMemo(() => {
    if (!posts.length) return null;

    return [...posts].sort(
      (a, b) => new Date(b.dateISO).getTime() - new Date(a.dateISO).getTime(),
    )[0];
  }, [posts]);

  // Com busca ou filtro ativo, o destaque some e todos os resultados vão para a grade
  const isFiltering = searchTerm.trim() !== "" || selectedCategory !== "Todos";
  const showFeatured = !!featuredPost && !isFiltering;

  const regularPosts = useMemo(() => {
    if (!showFeatured || !featuredPost) return filteredPosts;
    return filteredPosts.filter((post) => post.id !== featuredPost.id);
  }, [filteredPosts, featuredPost, showFeatured]);

  return (
    <PageShell>
      <PageHero
        eyebrow="Blog Eleven"
        title={
          <>
            Insights para impulsionar seu <Accent>negócio digital.</Accent>
          </>
        }
        description="Estratégias de desenvolvimento web, SEO, design e tecnologia elaboradas pela Eleven para você aplicar no seu projeto."
      >
        <div className="max-w-2xl">
          <label htmlFor="blog-search" className="sr-only">
            Buscar artigos do blog
          </label>
          <div className="flex items-center rounded-full border border-white/10 bg-white/[0.04] transition-colors focus-within:border-[#c6ff3d]/60">
            <Search className="ml-5 h-4 w-4 flex-shrink-0 text-white/40" aria-hidden="true" />
            <input
              id="blog-search"
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Busque por título, assunto, categoria ou autor"
              className="w-full border-0 bg-transparent px-4 py-4 text-white placeholder:text-white/35 focus:outline-none"
            />
          </div>
          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoria">
            {BLOG_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm transition-colors",
                    isActive
                      ? "border-[#c6ff3d] bg-[#c6ff3d] font-medium text-black"
                      : "border-white/10 text-white/60 hover:border-white/30 hover:text-white",
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </PageHero>

      {showFeatured && featuredPost && (
        <section className="px-5 pb-6 sm:px-8" aria-label="Artigo em destaque">
          <Link
            href={`/blog/${featuredPost.slug}`}
            className="reveal group relative mx-auto block max-w-6xl overflow-hidden rounded-[2rem] p-8 text-black sm:p-12"
            style={{ background: getAccentForCategory(featuredPost.category) }}
          >
            <div
              aria-hidden="true"
              className="animate-spin-slow pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/40 blur-3xl"
            />
            <div className="relative grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-end">
              <div>
                <div className="mb-8 flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.15em]">
                  <span className="rounded-full bg-black px-3 py-1.5 text-white">Destaque</span>
                  <span className="rounded-full border border-black/20 px-3 py-1.5">
                    {featuredPost.category}
                  </span>
                </div>
                <h2 className="text-[clamp(2rem,4.5vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
                  {featuredPost.title}
                </h2>
              </div>
              <div>
                <p className="mb-8 text-lg leading-relaxed text-black/70">{featuredPost.excerpt}</p>
                <div className="flex items-center justify-between gap-4 border-t border-black/15 pt-6 text-sm">
                  <span className="text-black/60">
                    {featuredPost.author} · {featuredPost.date}
                    {featuredPost.readTime ? ` · ${featuredPost.readTime}` : ""}
                  </span>
                  <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-black text-white transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </section>
      )}

      <section className="px-5 pb-24 pt-6 sm:px-8 sm:pb-32" aria-label="Artigos">
        <div className="mx-auto max-w-6xl">
          {regularPosts.length === 0 ? (
            <div className={`${ui.card} py-20 text-center`}>
              <p className="text-lg text-white/55">
                {isFiltering
                  ? "Nenhum post encontrado com os filtros selecionados."
                  : showFeatured
                    ? "Novos artigos em breve."
                    : "Nenhum post publicado ainda."}
              </p>
            </div>
          ) : (
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {regularPosts.map((post) => {
                const accent = getAccentForCategory(post.category);
                return (
                  <li key={post.id} className="reveal">
                    <SpotlightCard glow={`${accent}24`} className="h-full">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="flex h-full flex-col p-7"
                      >
                        <div className="mb-8 flex items-center justify-between text-xs font-medium uppercase tracking-[0.15em]">
                          <span style={{ color: accent }}>{post.category}</span>
                          {post.readTime && <span className="text-white/35">{post.readTime}</span>}
                        </div>
                        <h3 className="mb-4 text-2xl font-semibold leading-tight tracking-[-0.03em] transition-colors group-hover/spot:text-white">
                          {post.title}
                        </h3>
                        <p className="mb-10 line-clamp-3 text-[15px] leading-relaxed text-white/55">
                          {post.excerpt}
                        </p>
                        <div className="mt-auto flex items-center justify-between border-t border-white/[0.08] pt-5 text-sm text-white/45">
                          <span className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" aria-hidden="true" />
                            {post.date}
                          </span>
                          <ArrowUpRight
                            className="h-5 w-5 transition-transform duration-500 group-hover/spot:-translate-y-0.5 group-hover/spot:translate-x-0.5"
                            style={{ color: accent }}
                            aria-hidden="true"
                          />
                        </div>
                      </Link>
                    </SpotlightCard>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-8 sm:pb-32" aria-labelledby="newsletter-heading">
        <div className="reveal mx-auto grid max-w-6xl gap-10 rounded-[2rem] bg-[#f4f4ef] p-8 text-[#08080a] sm:p-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 id="newsletter-heading" className={ui.h2}>
              Receba os próximos <span className="font-display italic text-black/45">insights.</span>
            </h2>
            <p className="mt-5 text-black/55">
              Assine a newsletter da Eleven e receba artigos, dicas e novidades sobre presença
              digital diretamente no seu email.
            </p>
          </div>
          <div>
            <form
              className="flex flex-col gap-3 sm:flex-row"
              onSubmit={async (event) => {
                event.preventDefault();

                const trimmedEmail = newsletterEmail.trim();
                if (!trimmedEmail || newsletterStatus === "loading") return;

                setNewsletterStatus("loading");
                try {
                  const response = await fetch("/api/blog/newsletter", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email: trimmedEmail }),
                  });

                  const data = await response.json();

                  if (data.alreadySubscribed) {
                    setNewsletterStatus("already");
                  } else if (response.ok) {
                    setNewsletterStatus("success");
                    setNewsletterEmail("");
                  } else {
                    setNewsletterStatus("error");
                  }

                  setTimeout(() => setNewsletterStatus("idle"), 3000);
                } catch {
                  setNewsletterStatus("error");
                  setTimeout(() => setNewsletterStatus("idle"), 3000);
                }
              }}
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Endereço de email
              </label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                onBlur={(e) => setNewsletterEmail(e.target.value.trim())}
                placeholder="Digite seu melhor email"
                autoComplete="email"
                inputMode="email"
                required
                disabled={newsletterStatus === "loading"}
                className="w-full rounded-full border border-black/15 bg-white px-6 py-4 text-black placeholder:text-black/35 focus:border-black focus:outline-none disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={newsletterStatus === "loading"}
                className={`${ui.btnDark} flex-shrink-0 disabled:opacity-50`}
              >
                {newsletterStatus === "loading" ? "Enviando..." : "Quero receber"}
              </button>
            </form>
            <div aria-live="polite" className="mt-4 min-h-[1.25rem] text-sm">
              {newsletterStatus === "success" && (
                <p className="text-emerald-700">Inscrito com sucesso!</p>
              )}
              {newsletterStatus === "already" && (
                <p className="text-black/60">Você já está inscrito na newsletter!</p>
              )}
              {newsletterStatus === "error" && (
                <p className="text-red-600">Erro ao inscrever-se. Tente novamente.</p>
              )}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
