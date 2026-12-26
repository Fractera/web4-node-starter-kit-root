import type { ReactNode } from 'react'
import { WayPage } from '../../_widgets/static/widget-static-launch/way-page'

// The pages of the ways to launch (Roma to the core, Telegram 2596, 2026-12-26): one widget draws them all, each by its name. Its code and its words live with the page «Launch» itself, they are one subject.
export const WIDGETS: Record<string, (lang: string) => ReactNode> = {
  'widget-static-launch-computer': (lang) => <WayPage lang={lang} id="computer" />,
  'widget-static-launch-server': (lang) => <WayPage lang={lang} id="server" />,
  'widget-static-launch-domain': (lang) => <WayPage lang={lang} id="domain" />,
  'widget-static-launch-hq': (lang) => <WayPage lang={lang} id="hq" />,
  'widget-static-launch-ready': (lang) => <WayPage lang={lang} id="ready" />,
  'widget-static-launch-all': (lang) => <WayPage lang={lang} id="all" />,
  'widget-static-launch-together': (lang) => <WayPage lang={lang} id="together" />,
  'widget-static-launch-team': (lang) => <WayPage lang={lang} id="team" />,
  'widget-static-launch-person': (lang) => <WayPage lang={lang} id="person" />,
}
