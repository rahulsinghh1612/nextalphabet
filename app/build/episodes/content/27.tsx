import { ChevronRight } from "lucide-react";
import { EpisodeResourceLink, PromptBlock, ReaStep } from "@/components/episode-ui";

// Episode 27 = Reel 73 "edit" (Nov 18 2026): the simpler, four-step version of the reel setup, matching the reel
// exactly (desktop app, one prompt, three reels, your rules). One prompt does all four, one step at a time.

const STEPS = [
  { id: "app", title: "Get the desktop app" },
  { id: "prompt", title: "Paste one prompt" },
  { id: "reels", title: "Send it three reels" },
  { id: "rules", title: "Turn every fix into a rule" },
];

const RESOURCES = [
  {
    group: "The app",
    links: [
      { href: "https://claude.ai/download", title: "Claude desktop app", context: "Claude · download" },
      { href: "https://support.claude.com/en/articles/11145838-using-claude-code-with-your-pro-or-max-plan", title: "Which plans include Claude Code", context: "Claude · help" },
    ],
  },
  {
    group: "The tools it installs",
    links: [
      { href: "https://www.remotion.dev", title: "Remotion, for the animations", context: "remotion.dev" },
      { href: "https://www.remotion.dev/docs/license", title: "Remotion license", context: "if you're a company" },
      { href: "https://ffmpeg.org", title: "FFmpeg, for the cutting", context: "ffmpeg.org" },
      { href: "https://github.com/openai/whisper", title: "Whisper, for the captions", context: "OpenAI · GitHub" },
    ],
  },
];

export default function Episode27() {
  return (
    <div className="space-y-12 text-[15px] leading-7">
      <section>
        <h2 className="mb-3 text-lg font-semibold tracking-tight">Start here: copy this prompt</h2>
        <p className="mb-5 text-muted-foreground">Make one empty folder for your videos, open it in Claude Code in the desktop app, and paste this. It walks you through all four steps.</p>
        <PromptBlock>{`Turn this folder into my reel studio. Go one step at a time and wait for me to say "done" before the next.

1. Set up the folder
- Make three folders: raw (my footage), references (reels I like) and out (finished reels).
- Make rules.md. It starts empty and will hold every rule I give you.
- Make CLAUDE.md that says: read rules.md before every edit, show me still frames and wait for my OK before rendering, and change one thing at a time.

2. Install the tools
- Remotion for the animations, FFmpeg for the cutting and Whisper for the captions (whichever version runs best on my computer).
- Check what's already installed first, and ask before installing anything system-wide. If something needs my password, give me the command to run instead.
- Prove it works: make a 5-second test video with a moving title and one caption, and save it in out.

3. Learn my style
- Ask me to put three reels I like in references, then wait.
- Look at a frame every half second, transcribe them, and write style.md: the hook, how often things change, the layout, fonts, colours, captions and sounds.
- Take inspiration, never copy: no copying their words, characters or graphics.
- Show me three still frames of how my reels could look and let me pick one.

4. Turn every fix into a rule
- From now on, whenever I say I don't like something: fix it, add a short rule to rules.md (what to do and why), and tell me the rule in one line.
- Read rules.md before every new reel. If two rules disagree, the newer one wins.

At the end, give me a short list of what's done and anything I still need to do myself.`}</PromptBlock>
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

      <ReaStep n={1} id="app" title="Get the desktop app">
        <p className="text-muted-foreground">Use the Claude desktop app, not the website. Claude Code in the app can work with the files on your computer.</p>
      </ReaStep>

      <ReaStep n={2} id="prompt" title="Paste one prompt">
        <p className="text-muted-foreground">The prompt at the top sets up your folder and installs three free tools: Remotion for the animations, FFmpeg for the cutting and Whisper for the captions.</p>
      </ReaStep>

      <ReaStep n={3} id="reels" title="Send it three reels">
        <p className="text-muted-foreground">Drop three reels you like into the references folder. Claude studies every frame and makes your look from them, without copying.</p>
      </ReaStep>

      <ReaStep n={4} id="rules" title="Turn every fix into a rule">
        <p className="mb-3 text-muted-foreground">This is the part that makes it good. Every time you fix something, it becomes a rule, so the next reel starts better.</p>
        <p className="text-muted-foreground">I have almost ninety rules now.</p>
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
        <p className="text-sm leading-6 text-muted-foreground">The prompt and the tools are free. Claude Code itself needs a paid Claude plan.</p>
        <p className="mt-3 text-xs text-muted-foreground">Last checked: November 2026</p>
      </section>
    </div>
  );
}
