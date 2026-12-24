import type { Shape } from './index'

export function markdown(section: Shape): string[] {
  return [section.src ? `![${section.alt ?? section.caption}](${section.src})` : '', `*${section.caption}*`].filter(Boolean)
}
