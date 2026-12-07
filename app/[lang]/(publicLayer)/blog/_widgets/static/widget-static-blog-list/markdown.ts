import { allPosts, postWords } from "../../../_libs/posts"

// The blog's list for machines: one line per post, newest first.
export function markdown(lang: string): string {
  return allPosts().map((p) => `- [${postWords(p, lang).title}](/${lang}/blog/${p.slug}) — ${p.meta.date}`).join("\n")
}
