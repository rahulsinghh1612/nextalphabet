import { ChevronRight } from "lucide-react";
import { EpisodeResourceLink, PromptBlock, ReaStep } from "@/components/episode-ui";

// Episode 28 = Reel 74 "free" (Nov 26 2026): run Claude Code on free AI models with FreeLLMAPI (MIT, 87 free
// providers, 10.1B tokens a month, falls over to the next provider when one is rate-limited). Facts from the README,
// checked Nov 24–26 2026. Its author says "personal experimentation only", so the page says so plainly.

const STEPS = [
  { id: "install", title: "Install FreeLLMAPI" },
  { id: "keys", title: "Add three free keys" },
  { id: "connect", title: "Connect Claude Code" },
  { id: "use", title: "Use Claude Code as usual" },
];

const RESOURCES = [
  {
    group: "The tool",
    links: [
      { href: "https://github.com/tashfeenahmed/freellmapi", title: "FreeLLMAPI", context: "GitHub · open source, MIT" },
      { href: "https://github.com/tashfeenahmed/freellmapi/releases", title: "Desktop app for Mac and Windows", context: "GitHub · releases" },
      { href: "https://freellmapi.co/models.html", title: "Every free provider and model", context: "freellmapi.co" },
    ],
  },
  {
    group: "Free keys to start with",
    links: [
      { href: "https://aistudio.google.com/apikey", title: "Google AI Studio", context: "Google · free key" },
      { href: "https://console.groq.com/keys", title: "Groq", context: "Groq · free key" },
      { href: "https://cloud.cerebras.ai", title: "Cerebras", context: "Cerebras · free key" },
    ],
  },
];

export default function Episode28() {
  return (
    <div className="space-y-12 text-[15px] leading-7">
      <section>
        <h2 className="mb-3 text-lg font-semibold tracking-tight">Start here: copy this prompt</h2>
        <p className="mb-5 text-muted-foreground">Open Claude Code and paste this. It walks you through all four steps, one at a time.</p>
        <PromptBlock>{`Set me up with FreeLLMAPI (github.com/tashfeenahmed/freellmapi) so Claude Code runs on free AI models. Go one step at a time and wait for me to say "done" before the next.

1. Install it
- Check my computer: Mac, Windows or Linux, and whether Node 20+ or Docker is installed.
- Tell me the easiest way to install FreeLLMAPI for my setup: the desktop app from the GitHub releases page, or the one-line Docker install from the README. If a command needs my password, give it to me to run myself.
- Check the dashboard opens at http://localhost:3001.

2. Add three free keys
- Walk me through getting free API keys from Google AI Studio, Groq and Cerebras, one at a time, with the exact page to open.
- I'll paste each key on the Keys page of the dashboard myself. Never ask me to paste a key into this chat.

3. Connect Claude Code
- Ask me to copy my unified key from the top of the Keys page.
- Give me this command to run in my own terminal:
  npx freellmapi setup-claude --url http://localhost:3001 --api-key <my unified key>
- It backs up my Claude Code settings first. Tell me where that backup is.

4. Test it
- After I restart Claude Code, have it build something small, and show me in the dashboard which free model answered.

At the end, give me a short list of what's done, and how to switch Claude Code back to normal.`}</PromptBlock>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold tracking-tight">The four steps</h2>
        <ol className="space-y-1">
          {STEPS.map((step, i) => (
            <li key={step.id}>
              <a href={`#${step.id}`} className="group -mx-3 flex items-center gap-4 rounded-lg px-3 py-3 transition-colors hover:bg-muted/50">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border text-sm font-semibold text-foreground">{i + 1}</span>
                <span className="flex-1 font-medium text-foreground">{step.title}</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
              </a>
            </li>
          ))}
        </ol>
      </section>

      <ReaStep n={1} id="install" title="Install FreeLLMAPI">
        <p className="text-muted-foreground">It&apos;s a free, open source tool that sits between Claude Code and the free plans of 87 AI companies. The easiest way is the desktop app for Mac or Windows.</p>
      </ReaStep>

      <ReaStep n={2} id="keys" title="Add three free keys">
        <p className="mb-3 text-muted-foreground">Each company gives you a free key. Start with Google, Groq and Cerebras, and paste them on the Keys page of the dashboard.</p>
        <p className="text-muted-foreground">You can add more later. Each one adds more free tokens.</p>
      </ReaStep>

      <ReaStep n={3} id="connect" title="Connect Claude Code">
        <p className="text-muted-foreground">One line in your terminal points Claude Code at the tool. It backs up your settings first, so you can switch back.</p>
      </ReaStep>

      <ReaStep n={4} id="use" title="Use Claude Code as usual">
        <p className="text-muted-foreground">Work the way you do now. When one free plan runs out, the tool jumps to the next one, so you keep going at $0.</p>
      </ReaStep>

      <section>
        <h2 className="mb-5 text-lg font-semibold tracking-tight">Resources</h2>
        <div className="space-y-6">
          {RESOURCES.map((r) => (
            <div key={r.group}>
              <h3 className="mb-1 text-sm font-semibold text-muted-foreground">{r.group}</h3>
              <div className="space-y-1">
                {r.links.map((l) => <EpisodeResourceLink key={l.href} href={l.href} title={l.title} context={l.context} />)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border pt-8">
        <p className="text-sm leading-6 text-muted-foreground">Claude Code runs on other companies&apos; free models here, not on Claude itself. The tool&apos;s author says it&apos;s for personal experimentation only, so use it for side projects and switch to a paid API before you ship something real. Each provider&apos;s own terms still apply.</p>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">The tool is free and MIT licensed. There&apos;s an optional paid catalog ($19 a year), but you don&apos;t need it.</p>
        <p className="mt-3 text-xs text-muted-foreground">Last checked: November 2026</p>
      </section>
    </div>
  );
}
