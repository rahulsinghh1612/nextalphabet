import { ChevronRight } from "lucide-react";
import { EpisodeResourceLink, PromptBlock, ReaStep } from "@/components/episode-ui";

// Episode 29 = Reel 76 "rules" (Dec 22 2026): seven rules for working with AI agents, from Anthropic's "Rethinking
// Claude Code best practices" (claude.dev, Dec 16 2026). Commands checked against code.claude.com/docs on Dec 22 2026.

const RULES = [
  { id: "why", title: "Say what you want, and why" },
  { id: "reasons", title: "Tell it what it can’t see" },
  { id: "caps", title: "Stop writing rules in all caps" },
  { id: "finished", title: "Decide what finished looks like" },
  { id: "block", title: "Block what can’t be undone" },
  { id: "review", title: "Get a fresh agent to review" },
  { id: "bigger", title: "Give it a bigger task" },
];

const RESOURCES = [
  { href: "https://claude.dev/blog/rethinking-claude-code-best-practices", title: "Rethinking Claude Code best practices", context: "Anthropic · where the rules come from" },
  { href: "https://code.claude.com/docs/en/memory", title: "How CLAUDE.md works", context: "Claude Code docs" },
  { href: "https://code.claude.com/docs/en/permissions", title: "Blocking commands in the settings", context: "Claude Code docs" },
  { href: "https://code.claude.com/docs/en/goal", title: "How /goal works", context: "Claude Code docs" },
];

const Copy = ({ children }: { children: string }) => <div className="mt-4"><PromptBlock>{children}</PromptBlock></div>;

export default function Episode29() {
  return (
    <div className="space-y-12 text-[15px] leading-7">
      <section>
        <h2 className="mb-3 text-lg font-semibold tracking-tight">Start here: copy this prompt</h2>
        <p className="mb-5 text-muted-foreground">Open Claude Code in your project and paste this. It sets up the rules with you, one step at a time.</p>
        <PromptBlock>{`Help me set up this project for working with AI agents. Go one step at a time. Show me each change before you make it and wait for me to say "yes".

Use these as your guide:
- claude.dev/blog/rethinking-claude-code-best-practices
- code.claude.com/docs/en/memory
- code.claude.com/docs/en/permissions

1. Clean up my CLAUDE.md
- Read my CLAUDE.md. If I don't have one, tell me and go to step 2.
- List the lines you could work out by reading the code. Suggest removing them.
- List the rules written in all caps or with "always", "never" and "important". Rewrite each one in normal words, with the reason and when it applies.

2. Add what you can't see
- Ask me up to five short questions about why this project is built the way it is. Ask one at a time.
- Turn my answers into short lines like "We do X because Y" and add them to CLAUDE.md.

3. Block what can't be undone
- Look through this project for commands that delete data or can't be undone, such as database resets.
- Don't run any of them.
- Show me the exact deny rules to add to .claude/settings.json. Cover each way the command can be run, with and without npx.
- Keep the settings I already have.

4. Decide how we check work
- Find the command that runs my tests. If I have no tests, suggest the first three to write and stop so I can read them.
- Add that command to CLAUDE.md, with one line saying a task is finished when it passes.

At the end, give me a short list of what changed and what is left for me to do.`}</PromptBlock>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold tracking-tight">The seven rules</h2>
        <ol className="space-y-1">
          {RULES.map((rule, i) => (
            <li key={rule.id}>
              <a href={`#${rule.id}`} className="group -mx-3 flex items-center gap-4 rounded-lg px-3 py-3 transition-colors hover:bg-muted/50">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border text-sm font-semibold text-foreground">{i + 1}</span>
                <span className="flex-1 font-medium text-foreground">{rule.title}</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
              </a>
            </li>
          ))}
        </ol>
      </section>

      <ReaStep n={1} id="why" title={RULES[0].title}>
        <p className="text-muted-foreground">Give Claude the goal and the reason. Let it work out the steps.</p>
        <Copy>{`I want [what you want] because [why it matters].
You work out the steps.`}</Copy>
      </ReaStep>

      <ReaStep n={2} id="reasons" title={RULES[1].title}>
        <p className="text-muted-foreground">Claude can read your code, so don&apos;t describe it. Write down the reasons behind it in your CLAUDE.md.</p>
        <Copy>{`Add this to CLAUDE.md:
We do [the choice you made] because [the reason].`}</Copy>
      </ReaStep>

      <ReaStep n={3} id="caps" title={RULES[2].title}>
        <p className="text-muted-foreground">When a rule shouts, Claude can end up using it in places it doesn&apos;t belong. Say it normally and say when it applies.</p>
        <p className="mt-3 text-muted-foreground">Claude Code can check your old rules for you:</p>
        <Copy>{`/doctor prompt-audit`}</Copy>
        <p className="mt-4 text-muted-foreground">It lists what to fix and changes nothing until you ask. You need Claude Code 2.1.283 or newer.</p>
      </ReaStep>

      <ReaStep n={4} id="finished" title={RULES[3].title}>
        <p className="text-muted-foreground">Ask for the tests first and read them yourself. If the tests are wrong, the code will be too.</p>
        <Copy>{`I want to build [the feature].
Write the tests first, then stop so I can read them.
Don't write any other code until I say go.`}</Copy>
      </ReaStep>

      <ReaStep n={5} id="block" title={RULES[4].title}>
        <p className="text-muted-foreground">A line in your prompt is a request. A deny rule in the settings stops the command. This example blocks a Prisma database reset.</p>
        <p className="mt-3 text-muted-foreground">Add it to <code>.claude/settings.json</code> in your project:</p>
        <Copy>{`{
  "permissions": {
    "deny": [
      "Bash(npx prisma migrate reset *)",
      "Bash(prisma migrate reset *)"
    ]
  }
}`}</Copy>
        <p className="mt-4 text-muted-foreground">It works straight away. Type <code>/permissions</code> to see your rules.</p>
        <p className="mt-3 text-muted-foreground">It only catches the commands you list. The same reset inside a script or written another way can still run, so keep a backup of your data too.</p>
      </ReaStep>

      <ReaStep n={6} id="review" title={RULES[5].title}>
        <p className="text-muted-foreground">The agent that wrote the code is the wrong one to check it. This starts a separate reviewer that didn&apos;t write it. Run it before you merge:</p>
        <Copy>{`/code-review`}</Copy>
      </ReaStep>

      <ReaStep n={7} id="bigger" title={RULES[6].title}>
        <p className="text-muted-foreground">Once the rest is set up, hand over something larger. This keeps Claude working until your goal is met:</p>
        <Copy>{`/goal every test passes. Run the tests and show me the results.`}</Copy>
        <p className="mt-4 text-muted-foreground">You don&apos;t have to watch every step. Check the result at the end.</p>
        <p className="mt-3 text-muted-foreground">Long tasks use more of your limit. Type <code>/goal clear</code> to stop.</p>
      </ReaStep>

      <section>
        <h2 className="mb-3 text-lg font-semibold tracking-tight">Resources</h2>
        <div className="space-y-1">
          {RESOURCES.map((l) => <EpisodeResourceLink key={l.href} href={l.href} title={l.title} context={l.context} />)}
        </div>
      </section>

      <section className="border-t border-border pt-8">
        <p className="text-sm leading-6 text-muted-foreground">The rules come from Anthropic&apos;s article. The wording and the prompts are mine. Commands can change, so update Claude Code first if one doesn&apos;t work.</p>
        <p className="mt-3 text-xs text-muted-foreground">Last checked: December 2026</p>
      </section>
    </div>
  );
}
