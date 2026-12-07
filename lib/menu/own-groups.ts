import "server-only"
import type { ShellGroup } from "@/components/shell/shell-types"
import { liveSections } from "@/lib/starters/store"
import { allPosts, postWords } from "@/app/[lang]/(publicLayer)/blog/_libs/posts"

// ROOT'S OWN HEADER GROUPS (root step 1-1): «Блог» and «Стартеры» in place of the node's element catalogue.
// The starters dropdown is two levels, like the custom template's Projects: its first card is every starter (newest first),
// the rest are the store's sections that hold starters. The sections come from the store's public door (ISR tag `starters`).

const WORDS: Record<string, { blog: string; blogAll: string; starters: string; all: string }> = {
  en: { blog: "Blog", blogAll: "Every article, newest first", starters: "Starters", all: "Every starter, newest first" },
  ru: { blog: "Блог", blogAll: "Все статьи, новые сверху", starters: "Стартеры", all: "Все стартеры, новые сверху" },
  de: { blog: "Blog", blogAll: "Alle Artikel, neueste zuerst", starters: "Starter", all: "Alle Starter, neueste zuerst" },
  es: { blog: "Blog", blogAll: "Todos los artículos, los más nuevos primero", starters: "Starters", all: "Todos los starters, los más nuevos primero" },
  fr: { blog: "Blog", blogAll: "Tous les articles, les plus récents d’abord", starters: "Starters", all: "Tous les starters, les plus récents d’abord" },
  it: { blog: "Blog", blogAll: "Tutti gli articoli, i più recenti prima", starters: "Starter", all: "Tutti gli starter, i più recenti prima" },
  nl: { blog: "Blog", blogAll: "Alle artikelen, nieuwste eerst", starters: "Starters", all: "Alle starters, nieuwste eerst" },
  pl: { blog: "Blog", blogAll: "Wszystkie artykuły, najnowsze na górze", starters: "Startery", all: "Wszystkie startery, najnowsze na górze" },
  pt: { blog: "Blog", blogAll: "Todos os artigos, os mais recentes primeiro", starters: "Starters", all: "Todos os starters, os mais recentes primeiro" },
  tr: { blog: "Blog", blogAll: "Tüm yazılar, en yeniler önce", starters: "Başlangıç paketleri", all: "Tüm başlangıç paketleri, en yeniler önce" },
}

export async function ownHeaderGroups(lang: string): Promise<ShellGroup[]> {
  const w = WORDS[lang] ?? WORDS.en
  const sections = await liveSections(lang)
  return [
    // The blog's navigation as the core's blog had it (`blog/_data/group.ts`, c3885c84): «Blog» opens a dropdown of its posts.
    {
      slug: "blog",
      label: w.blog,
      description: w.blogAll,
      order: -2,
      childrenAsDropdown: true,
      roles: "public",
      children: allPosts().map((p) => ({ slug: p.slug, title: postWords(p, lang).title, href: `/${lang}/blog/${p.slug}`, description: postWords(p, lang).excerpt })),
    },
    {
      slug: "starters",
      label: w.starters,
      description: w.all,
      order: -1,
      childrenAsDropdown: sections.length > 0,
      roles: "public",
      children: sections.map((s) => ({
        slug: s.slug,
        title: s.title,
        href: `/${lang}/starters/${s.slug}`,
        ...(s.description ? { description: s.description } : {}),
      })),
    },
  ]
}
