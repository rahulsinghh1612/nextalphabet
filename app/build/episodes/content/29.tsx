import { EpisodeResourceLink, PromptBlock } from "@/components/episode-ui";

// Episode 29 = Reel 76 "rules" (Dec 22 2026): seven rules for working with AI agents, from Anthropic's "Rethinking
// Claude Code best practices" (claude.dev, Dec 16 2026). Rahul wants it to be one prompt: paste it and you're done.
// Commands and settings checked against code.claude.com/docs on Dec 22 2026.

const RULES = [
  { title: "Say what you want, and why", text: "Claude works out the steps." },
  { title: "Tell it what it can’t see", text: "It can read your code. It can’t read your reasons." },
  { title: "Stop writing rules in all caps", text: "Claude ends up using them in the wrong places." },
  { title: "Decide what finished looks like", text: "Tests come first and you read them." },
  { title: "Block what can’t be undone", text: "Put it in the settings, because a prompt can be missed." },
  { title: "Get a fresh agent to review", text: "Use one that didn’t write the code." },
  { title: "Give it a bigger task", text: "Let it run and check the result at the end." },
];

const RESOURCES = [
  { href: "https://claude.dev/blog/rethinking-claude-code-best-practices", title: "Rethinking Claude Code best practices", context: "Anthropic · where the rules come from" },
  { href: "https://code.claude.com/docs/en/permissions", title: "Blocking commands in the settings", context: "Claude Code docs" },
];

export default function Episode29() {
  return (
    <div className="space-y-12 text-[15px] leading-7">
      <section>
        <h2 className="mb-3 text-lg font-semibold tracking-tight">Copy this prompt</h2>
        <p className="mb-5 text-muted-foreground">Open Claude Code in your project and paste it. Claude sets up all seven rules for you.</p>
        <PromptBlock>{`Set up this project to follow Anthropic's new rules for working with AI agents. Do all of it in one go and only stop if you need my permission.

The rules come from here:
- claude.dev/blog/rethinking-claude-code-best-practices
- code.claude.com/docs/en/memory
- code.claude.com/docs/en/permissions

Before you start
- If CLAUDE.md or .claude/settings.json exists, save a copy next to it ending in .backup.
- Don't change my app's code. Don't run anything that deletes data.

1. Clean up CLAUDE.md (create it if there isn't one)
- Remove lines you can work out by reading the code.
- Rewrite rules in all caps as normal sentences. Say when each one applies. Keep the meaning.
- Keep every reason, warning and decision that isn't in the code.

2. Add a short section called "How we work" to CLAUDE.md
- I'll tell you what I want and why. You work out the steps.
- For a new feature, write the tests first, then stop so I can read them.
- A task is finished when the tests pass. Add this project's real test command. If there isn't one, say so.
- Before we merge, a fresh agent that didn't write the code reviews it.
- Once I've read the tests, keep going until it's finished. Then show me the result and the test output.

3. Block what can't be undone
- Find the commands that delete data or can't be undone, like a database reset. Check my scripts and the tools this project uses.
- Add them to permissions.deny in .claude/settings.json. Cover each way they can be run, with and without npx, and any package.json script that runs them.
- Keep my other settings and check the file is valid JSON.

When you're done, tell me in plain words:
- what you changed
- what is now blocked
- up to three questions about why the project is built this way. I can skip them. If I answer, add the reasons to CLAUDE.md.`}</PromptBlock>
      </section>

      <section>
        <h2 className="mb-5 text-lg font-semibold tracking-tight">The seven rules it sets up</h2>
        <ol className="space-y-4">
          {RULES.map((rule, i) => (
            <li key={rule.title} className="flex gap-4">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border text-sm font-semibold text-foreground">{i + 1}</span>
              <div>
                <p className="font-medium text-foreground">{rule.title}</p>
                <p className="text-muted-foreground">{rule.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold tracking-tight">Resources</h2>
        <div className="space-y-1">
          {RESOURCES.map((l) => <EpisodeResourceLink key={l.href} href={l.href} title={l.title} context={l.context} />)}
        </div>
      </section>

      <section className="border-t border-border pt-8">
        <p className="text-sm leading-6 text-muted-foreground">Blocking only catches the commands it lists, so keep a backup of your data too. The rules come from Anthropic&apos;s article. The prompt is mine.</p>
        <p className="mt-3 text-xs text-muted-foreground">Last checked: December 2026</p>
      </section>
    </div>
  );
}
