import "server-only"
import type { ShellGroup } from "@/components/shell/shell-types"
import { liveSections } from "@/lib/starters/store"

// ROOT'S OWN HEADER GROUPS (root step 1-1): «Блог» and «Стартеры» in place of the node's element catalogue.
// The starters dropdown is two levels, like the custom template's Projects: its first card is every starter (newest first),
// the rest are the store's sections that hold starters. The sections come from the store's public door (ISR tag `starters`).

const WORDS: Record<string, { blog: string; starters: string; all: string }> = {
  en: { blog: "Blog", starters: "Starters", all: "Every starter, newest first" },
  ru: { blog: "Блог", starters: "Стартеры", all: "Все стартеры, новые сверху" },
}

export async function ownHeaderGroups(lang: string): Promise<ShellGroup[]> {
  const w = WORDS[lang] ?? WORDS.en
  const sections = await liveSections(lang)
  return [
    { slug: "blog", label: w.blog, order: -2, childrenAsDropdown: false, roles: "public", children: [] },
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
