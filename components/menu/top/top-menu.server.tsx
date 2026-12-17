import { slotHasGroups } from "@/lib/menu/group-menus";
import { DrawerToggle } from "@/components/menu/shared/drawer-toggle.client";
import { topMenuUi } from "@/components/menu/top/top-menu.i18n";
import { ProjectHeader } from "@/components/shell/project-header";
import { siteShellData } from "@/lib/shell/site-shell-data";
import { CHROME_FONT, ownHeaderGroups } from "@/lib/menu/own-groups";

// ШАПКА САЙТА = ШАПКА ПРОЕКТА (285-3). Вид живёт в `components/shell/` — одна копия для сайта, входа, ядра и
// каждой новой службы; сюда остаётся только то, что есть у одного сайта: кнопки ящиков слева/справа.
// Данные — `siteShellData(lang)`, та же функция, что отдаёт статическая дверь `/api/shell/<язык>`.
export async function TopMenu({ lang }: { lang: string }) {
  const ui = topMenuUi(lang);
  const leftHas = slotHasGroups("left", lang);
  const rightHas = slotHasGroups("right", lang);
  // Root step 1-1, 1-27: root's own header — Start, Projects, Design (`lib/menu/own-groups.ts`), never the node's element list (`/api/shell` keeps it).
  const ownGroups = await ownHeaderGroups(lang);
  // 1-27: the header draws in projects.fractera.ai's font (Geist sans), not in this site's own body font
  return (
    <div data-block="rch01" className={`contents ${CHROME_FONT}`}>
    <ProjectHeader
      // 1-27: no sign-in button in the header, as on projects.fractera.ai; sign-in stays at its own address
      data={{ ...siteShellData(lang, { own: true, ownGroups }), account: null }}
      leftSlot={leftHas ? <DrawerToggle side="left" labels={{ open: ui.openLeft, close: ui.closeLeft }} /> : undefined}
      rightSlot={rightHas ? <DrawerToggle side="right" labels={{ open: ui.openRight, close: ui.closeRight }} /> : undefined}
    />
    </div>
  );
}
