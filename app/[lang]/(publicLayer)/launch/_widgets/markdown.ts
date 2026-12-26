import { wayMarkdown } from "../../_widgets/static/widget-static-launch/markdown"

// The pages of the ways for machines (the Markdown copy, llms-full.txt). Keys equal `WIDGETS`.
export const WIDGET_MARKDOWN: Record<string, (lang: string) => string> = {
  "widget-static-launch-computer": wayMarkdown("computer"),
  "widget-static-launch-server": wayMarkdown("server"),
  "widget-static-launch-domain": wayMarkdown("domain"),
  "widget-static-launch-hq": wayMarkdown("hq"),
  "widget-static-launch-ready": wayMarkdown("ready"),
  "widget-static-launch-all": wayMarkdown("all"),
  "widget-static-launch-together": wayMarkdown("together"),
  "widget-static-launch-team": wayMarkdown("team"),
  "widget-static-launch-person": wayMarkdown("person"),
}
