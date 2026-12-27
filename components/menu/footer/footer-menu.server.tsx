import { ProjectFooter } from "@/components/shell/project-footer";
import { siteShellData } from "@/lib/shell/site-shell-data";
import { CHROME_FONT, ownFooterGroups } from "@/lib/menu/own-groups";
import { ownSocials } from "@/lib/menu/own-socials";

// ПОДВАЛ САЙТА = ПОДВАЛ ПРОЕКТА (285-3). Вид — `components/shell/project-footer.tsx`, одна копия для сайта,
// входа, ядра и каждой новой службы; данные — `siteShellData(lang)`, та же функция, что у двери `/api/shell`.
//
// 🪦 Здесь жил полный подвал со своей историей решений (страницы подвала под выключателем `footerPages`,
// снятые навигатор слоёв и полоса действий, мёртвые выключатели 522, подвал вне переключателя ширины). Все
// ДЕЙСТВУЮЩИЕ правила перенесены в `components/shell/project-footer.tsx` и `lib/shell/site-shell-data.ts`;
// полный прежний текст — `git show v1.6.0:components/menu/footer/footer-menu.server.tsx`.
// Root 1-27 (Roma, Telegram 913 and 915): the footer of root's own site is built exactly like projects.fractera.ai's — Home,
// Projects, Design, then the legal pages (`lib/menu/own-groups.ts`), no heading over them, the header's font. The door
// `/api/shell/<lang>` still serves the other elements `siteShellData(lang)` untouched.
export function FooterMenu({ lang }: { lang: string }) {
  const data = siteShellData(lang);
  return (
    <div data-block="rch02" className={`contents ${CHROME_FONT}`}>
      <ProjectFooter data={{ ...data, socials: ownSocials(lang), footer: ownFooterGroups(lang), words: { ...data.words, footerPages: "" } }} />
    </div>
  );
}
