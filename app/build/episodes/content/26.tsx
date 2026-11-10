import type React from "react";
import { ChevronRight } from "lucide-react";
import { EpisodeResourceLink, PromptBlock, ReaStep } from "@/components/episode-ui";

// Episode 26 = Reel 70 "agents" (Nov 10 2026). Every price and access line was checked on the official pages that day:
// openai.com/index/introducing-dots + chatgpt.com/pricing, meta.com help "About Muse subscriptions", x.ai/bot,
// claude.com/product/claude-duet + claude.com/pricing.

const STEPS = [
  { id: "compare", title: "Read the details" },
  { id: "pick", title: "Pick the one that fits you" },
  { id: "first-job", title: "Give it its first job" },
  { id: "approvals", title: "Decide what it asks you about" },
];

const AGENTS = [
  {
    name: "Dots",
    maker: "OpenAI",
    job: "Your goals",
    price: "Included in ChatGPT Pro and Business Premium. Your first dot costs nothing extra.",
    who: "Pro, Business Premium and Enterprise plans, rolling out in eligible countries.",
    best: "One ongoing goal it keeps pushing forward on its own computer.",
    asks: "Before anything that touches your accounts or shares information. Password changes always stay with you.",
  },
  {
    name: "Muse",
    maker: "Meta",
    job: "Your life",
    price: "Free with a weekly limit. Power plan $20 a month, Max plan $100 a month.",
    who: "Limited testing, not in every country yet. You need to be 18+ with a Meta account.",
    best: "Personal errands: bookings, shopping, forms and reminders.",
    asks: "Before sensitive actions like sending an email or paying for something.",
  },
  {
    name: "Grok Bot",
    maker: "xAI",
    job: "Your team",
    price: "Included from Premium at $30 a month. Super is $100, Ultra is $200.",
    who: "Premium, Super, Ultra, Teams and Enterprise. On desktop and iOS.",
    best: "A team of bots, each with its own job, working at the same time.",
    asks: "Comes back to you when your approval is needed.",
  },
  {
    name: "Claude Duet",
    maker: "Anthropic",
    job: "Your work",
    price: "Included in Claude Pro ($20 a month, or $17 billed yearly), Max ($100) and Ultra ($200).",
    who: "Research preview in the US only, by waitlist. Not on Team or Enterprise yet.",
    best: "Watching your work apps and sending you a summary every morning.",
    asks: "Before sensitive things like sending messages or paying.",
  },
];

const FIRST_JOBS = [
  { name: "Dots", job: "“Find 20 beta testers for my app. Post in three communities and check with me before you email anyone.”" },
  { name: "Muse", job: "“Book a table for two on Friday at 8 and remind me on Thursday.”" },
  { name: "Grok Bot", job: "“Make a research bot that compares my top 10 competitors and a sales bot that drafts emails to my leads.”" },
  { name: "Claude Duet", job: "“Every morning, tell me what happened in my email and Slack overnight and what needs a decision.”" },
];

const RESOURCES = [
  {
    group: "Dots (OpenAI)",
    links: [
      { href: "https://openai.com/index/introducing-dots/", title: "Introducing dots", context: "OpenAI" },
      { href: "https://chatgpt.com/pricing", title: "ChatGPT plans and prices in your country", context: "ChatGPT · pricing" },
    ],
  },
  {
    group: "Muse (Meta)",
    links: [
      { href: "https://muse.ai", title: "Muse", context: "muse.ai" },
      { href: "https://www.meta.com/help/subscriptions/1021145227643680/", title: "About Muse subscriptions", context: "Meta · help" },
    ],
  },
  {
    group: "Grok Bot (xAI)",
    links: [{ href: "https://x.ai/bot", title: "Grok Bot, plans and download", context: "xAI" }],
  },
  {
    group: "Claude Duet (Anthropic)",
    links: [
      { href: "https://claude.com/product/claude-duet", title: "Claude Duet and the waitlist", context: "Claude" },
      { href: "https://claude.com/pricing", title: "Claude plans and prices", context: "Claude · pricing" },
    ],
  },
];

const Line = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div>
    <dt className="text-[13px] font-semibold text-muted-foreground">{label}</dt>
    <dd className="text-[15px] leading-6 text-foreground">{children}</dd>
  </div>
);

// The chart the reel promises: agents across the top (real product icons), four rows. Scrolls sideways on a phone with
// the row labels pinned.
const CHART_COLS = [
  { name: "Dots", maker: "OpenAI", icon: "/build/ep26/dots.png" },
  { name: "Muse", maker: "Meta", icon: "/build/ep26/muse.png" },
  { name: "Grok Bot", maker: "xAI", icon: "/build/ep26/grok.svg" },
  { name: "Claude Duet", maker: "Anthropic", icon: "/build/ep26/duet.svg" },
];
const CHART_ROWS: { label: string; cells: string[] }[] = [
  { label: "Price a month", cells: ["In ChatGPT Pro or Business Premium", "Free to start, or $20 / $100", "From $30", "In Claude Pro ($20), Max or Ultra"] },
  { label: "Who can get it", cells: ["Eligible countries, rolling out", "Limited testing, not every country", "Premium, Super, Ultra and Teams plans", "US only, by waitlist"] },
  { label: "Best for", cells: ["One ongoing goal", "Personal errands", "A team of bots", "Your work apps"] },
  { label: "Checks with you", cells: ["Account changes and sharing", "Payments and emails", "When approval is needed", "Messages and payments"] },
  { label: "Its job", cells: ["Your goals", "Your life", "Your team", "Your work"] },
];
function Chart() {
  return (
    <div className="-mx-1 overflow-x-auto px-1 pb-3">
      <div className="min-w-[600px] overflow-hidden rounded-xl border-2 border-[#141414] bg-white shadow-[4px_4px_0_0_#141414]">
        <table className="w-full border-collapse text-left text-[14px] leading-5">
          <thead>
            <tr>
              <th className="sticky left-0 z-10 w-[120px] bg-white p-3" />
              {CHART_COLS.map((c) => (
                <th key={c.name} className="border-l border-[#eee9de] p-3 align-bottom font-normal">
                  <img src={c.icon} alt="" className="mb-2 h-10 w-10 object-contain" />
                  <div className="font-semibold text-foreground">{c.name}</div>
                  <div className="text-[13px] text-muted-foreground">{c.maker}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CHART_ROWS.map((r) => (
              <tr key={r.label} className="border-t border-[#eee9de]">
                <th scope="row" className="sticky left-0 z-10 bg-white p-3 align-top text-[13px] font-semibold text-muted-foreground">{r.label}</th>
                {r.cells.map((cell, i) => (
                  <td key={i} className="border-l border-[#eee9de] p-3 align-top text-foreground">
                    {r.label === "Its job" ? <span className="rounded-md bg-[#ffe36e] px-1.5 py-0.5 font-semibold">{cell}</span> : cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[13px] text-muted-foreground sm:hidden">Swipe the chart to see all four.</p>
    </div>
  );
}

export default function Episode26() {
  return (
    <div className="space-y-12 text-[15px] leading-7">
      <section>
        <h2 className="mb-3 text-lg font-semibold tracking-tight">The full comparison</h2>
        <p className="mb-5 text-muted-foreground">Checked on each company&apos;s own page on November 10, 2026.</p>
        <Chart />
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold tracking-tight">Start here: copy this prompt</h2>
        <p className="mb-5 text-muted-foreground">Paste it into ChatGPT or Claude. It asks you three questions, picks the right agent for you and walks you through setting it up.</p>
        <PromptBlock>{`Help me choose and set up one AI agent that works for me in the background. Here are the four options (checked November 2026, confirm prices on the official pages):

- OpenAI Dots: included in ChatGPT Pro and Business Premium (the first dot costs nothing extra). Best for one ongoing goal. https://openai.com/index/introducing-dots/
- Meta Muse: free with a weekly limit, or $20 / $100 a month. Best for personal errands like bookings, shopping and forms. Limited testing, not in every country. https://muse.ai
- xAI Grok Bot: included from the $30 a month Premium plan. Best for a team of bots with different jobs. https://x.ai/bot
- Anthropic Claude Duet: included in Claude Pro, Max and Ultra, US only, by waitlist. Best for watching my work apps and a morning summary. https://claude.com/product/claude-duet

Ask me three questions, one at a time: which country I'm in, what I want it to handle first, and how much I want to spend a month.

Then recommend one, explain why in two sentences, and walk me through signing up and giving it its first job, one step at a time. Wait for me to say "done" after each step.

Never enter a password or payment details for me. At the end, list what's done and what's left.`}</PromptBlock>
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

      <ReaStep n={1} id="compare" title="Read the details">
        <p className="mb-5 text-muted-foreground">Same idea, four different jobs. Prices are per month.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {AGENTS.map((a) => (
            <div key={a.name} className="rounded-xl border-2 border-foreground bg-white p-5 shadow-[4px_4px_0_0_#141414]">
              <div className="mb-4 flex items-baseline justify-between gap-3">
                <div>
                  <div className="text-lg font-semibold text-foreground">{a.name}</div>
                  <div className="text-sm text-muted-foreground">by {a.maker}</div>
                </div>
                <span className="rounded-md bg-[#ffe36e] px-2 py-0.5 text-sm font-semibold text-foreground">{a.job}</span>
              </div>
              <dl className="space-y-3">
                <Line label="Price">{a.price}</Line>
                <Line label="Who can get it">{a.who}</Line>
                <Line label="Best for">{a.best}</Line>
                <Line label="Checks with you">{a.asks}</Line>
              </dl>
            </div>
          ))}
        </div>
      </ReaStep>

      <ReaStep n={2} id="pick" title="Pick the one that fits you">
        <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Want it free to start: Muse.</li>
          <li>Already pay for ChatGPT Pro: Dots.</li>
          <li>Want several helpers at once: Grok Bot.</li>
          <li>In the US and on Claude Pro: join the Claude Duet waitlist.</li>
        </ul>
      </ReaStep>

      <ReaStep n={3} id="first-job" title="Give it its first job">
        <p className="mb-3 text-muted-foreground">Start with one small, clear job. Here&apos;s one for each:</p>
        <ul className="space-y-2">
          {FIRST_JOBS.map((j) => (
            <li key={j.name} className="text-muted-foreground"><span className="font-semibold text-foreground">{j.name}:</span> {j.job}</li>
          ))}
        </ul>
      </ReaStep>

      <ReaStep n={4} id="approvals" title="Decide what it asks you about">
        <p className="mb-3 text-muted-foreground">All four check with you before risky things. Look at the approval settings on day one.</p>
        <p className="text-muted-foreground">Start strict: approve every payment and every message it sends. Loosen it once you trust it.</p>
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
        <p className="text-sm leading-6 text-muted-foreground">All four are new and still changing. Prices, plans and countries move fast, so check the official page before you pay.</p>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">Prices are in US dollars. ChatGPT shows local prices, for example ₹10,699 a month for Pro in India.</p>
        <p className="mt-3 text-xs text-muted-foreground">Last checked: November 10, 2026</p>
      </section>
    </div>
  );
}
