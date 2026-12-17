export type Platform = "web" | "ios" | "android";
type Scores = Record<Platform, number>;
type Option = { label: string; detail?: string; scores: Scores; reasons: Partial<Record<Platform, string>> };
type Question = { title: string; hint: string; options: Option[] };

const option = (label: string, scores: [number, number, number], reasons: Option["reasons"], detail?: string): Option =>
  ({ label, detail, scores: { web: scores[0], ios: scores[1], android: scores[2] }, reasons });

export const quizTitle = "iOS, Android or Web: what should you build first?";
export const closingLine = "The goal isn't to be everywhere. Start where your product has the best chance of working.";
export const questions: Question[] = [
  { title: "Where will people do the main task?", hint: "Picture one real use: a long session at a desk, a quick check on the go, or moving between both.", options: [
    option("At a desk, on a laptop or desktop", [12, 0, 0], { web: "People will use it on a laptop or in a browser, so a web app fits their workflow." }),
    option("On their phone, throughout the day", [0, 6, 6], { ios: "Your product belongs on a phone, where people can reach it throughout the day.", android: "Your product belongs on a phone, where people can reach it throughout the day." }),
    option("Across a computer and phone", [4, 2, 2], { web: "You need to reach both laptops and phones; one responsive web app can cover both." }),
  ] },
  { title: "How often does the problem come up?", hint: "Think about how often someone needs the core task, not how often you hope they open the app.", options: [
    option("Every day — it's a habit", [0, 2, 2], { ios: "Daily use gives people a reason to keep your app on their phone.", android: "Daily use gives people a reason to keep your app on their phone." }),
    option("About once a week", [2, 1, 1], { web: "Weekly use can work well with a simple link people return to." }),
    option("Occasionally, when they need it", [4, 0, 0], { web: "Occasional users can open a link without committing to an app download." }),
  ] },
  { title: "Which phone features must work at launch?", hint: "Choose the most demanding requirement. Leave out features that can wait.", options: [
    option("None of these", [5, 0, 0], { web: "Your first version doesn't depend on phone features, which keeps a web launch straightforward." }, "The core experience works in a browser."),
    option("Basic camera or location access", [2, 1, 1], { web: "Basic camera or location access can often work in a browser, with user permission." }, "For example, uploading a photo or finding nearby places."),
    option("Reliable notifications or offline use", [0, 6, 6], { ios: "Notifications or dependable offline use are central to your product, making a native app a strong fit.", android: "Notifications or dependable offline use are central to your product, making a native app a strong fit." }, "These are essential to the experience."),
    option("Deep phone integration", [0, 9, 9], { ios: "Widgets, health data or background location call for deeper phone integration.", android: "Widgets, health data or background location call for deeper phone integration." }, "Widgets, health data or background location."),
  ] },
  { title: "Where will you find your first 20 users?", hint: "Choose your first reachable market, not your eventual audience. Check their actual devices before committing.", options: [
    option("US, UK, Europe, Japan or Australia", [0, 5, 1], { ios: "Your target regions make iOS a useful starting hypothesis; confirm it with your first users' devices." }),
    option("India, Southeast Asia, Latin America or Africa", [0, 0, 7], { android: "Your target regions make Android a useful starting hypothesis; confirm it with your first users' devices." }),
    option("Everywhere / I'm not sure yet", [2, 1, 2], { web: "A web link lets you test demand across markets before choosing a mobile platform.", android: "With no single target market yet, Android is a reasonable candidate if broad mobile reach is your priority." }),
  ] },
  { title: "What will fund the first version?", hint: "Pick the model you want to test first. A subscription is different from needing thousands of ad viewers.", options: [
    option("Subscription or a paid product", [2, 4, 1], { web: "A paid web product lets you test willingness to pay with direct access to customers.", ios: "A paid product makes iOS a sensible place to test willingness to pay among mobile users." }),
    option("In-app purchases", [0, 4, 2], { ios: "In-app purchases make iOS a sensible place to test your mobile business model.", android: "In-app purchases fit a native mobile product and can be tested with your Android audience." }),
    option("Ads — I need a large audience", [1, 1, 5], { android: "Your ad model depends on reach, which strengthens the case for Android." }),
    option("Free for now", [3, 0, 0], { web: "You're testing a free product, so a shareable web version can help you learn before investing in distribution." }),
  ] },
  { title: "Who uses it, and in what setting?", hint: "A team at a desk and a team out on deliveries need different experiences.", options: [
    option("People using it for themselves", [0, 2, 2], { ios: "A consumer product can fit naturally into an app people keep on their phone.", android: "A consumer product can fit naturally into an app people keep on their phone." }),
    option("Teams working at a desk", [6, 0, 0], { web: "Your users work in teams at a desk, where a browser fits their day and avoids coordinating app installs." }),
    option("Teams working on the move", [0, 5, 5], { ios: "Your team users work on the move, making a phone app a practical fit for the job.", android: "Your team users work on the move, making a phone app a practical fit for the job." }),
  ] },
  { title: "What can you ship a working version with?", hint: "Pick what you or your builder can use today, without learning a new stack first.", options: [
    option("Web — HTML, JavaScript or React", [5, 0, 0], { web: "Your existing web skills shorten the path to a working first version." }),
    option("Swift / iOS", [0, 5, 0], { ios: "You already have iOS skills, so you can spend more time testing the product." }),
    option("Kotlin / Android", [0, 0, 5], { android: "You already have Android skills, so you can spend more time testing the product." }),
    option("No-code or AI tools", [3, 1, 1], { web: "A small web prototype is an approachable way to test an idea with no-code or AI tools." }),
  ] },
  { title: "How often will you change the core workflow?", hint: "Think about the first month of testing: changing screens and behaviour, not just updating content.", options: [
    option("Daily — I'll be experimenting a lot", [6, 0, 0], { web: "You want to ship daily; web updates don't have to wait for app store review." }),
    option("Weekly — regular improvements", [3, 1, 1], { web: "Weekly improvements are easy to put in front of everyone through a web app." }),
    option("Rarely — the core is fairly settled", [0, 2, 2], { ios: "Your core experience is fairly settled, so an app store release cycle is less of a constraint.", android: "Your core experience is fairly settled, so an app store release cycle is less of a constraint." }),
  ] },
];

export const verdicts: Record<Platform, { title: string; step: string }> = {
  web: { title: "Start with a web app", step: "Build one core workflow as a responsive web prototype and send the link to five target users. Ask each whether they'd pay to keep using it." },
  ios: { title: "Start with iOS", step: "Put one core workflow into an iPhone prototype and test it with five target users who use iPhones. Ask each whether they'd pay to keep using it." },
  android: { title: "Start with Android", step: "Put one core workflow into an Android prototype and test it with five target users on their own phones. Ask each whether they'd use it again and how they'd expect it to be funded." },
};

// A directional decision aid, not market statistics or a prediction of success.
// Usage context dominates. Daily usage and paid-market signals are conditional.
export function getResult(answers: number[]) {
  if (answers.length !== questions.length || answers.some((a, i) => !Number.isInteger(a) || !questions[i].options[a])) {
    throw new Error("Answer all eight questions before calculating a result.");
  }
  const selected = answers.map((answer, index) => questions[index].options[answer]);
  const scores: Scores = { web: 0, ios: 0, android: 0 };
  const contributions = selected.map((answer) => ({ ...answer.scores }));
  if (answers[0] === 0) contributions[1] = { web: answers[1] === 0 ? 3 : contributions[1].web, ios: 0, android: 0 };
  if (answers[0] !== 0 && answers[1] === 0) {
    contributions[1].ios += 3;
    contributions[1].android += 3;
  }
  if (answers[0] !== 0 && answers[3] === 0 && answers[4] <= 1) contributions[4].ios += 3;
  const platforms: Platform[] = ["web", "ios", "android"];
  for (const contribution of contributions) for (const platform of platforms) scores[platform] += contribution[platform];
  // Resolve exact ties using the primary usage context, then the audience, then skills.
  const preferred: Platform = answers[0] === 0 || (answers[0] === 2 && answers[2] <= 1) ? "web"
    : answers[3] === 1 ? "android" : answers[3] === 0 ? "ios" : answers[6] === 2 ? "android" : "ios";
  const ranked = [...platforms].sort((a, b) => scores[b] - scores[a] || Number(b === preferred) - Number(a === preferred));
  const winner = ranked[0];
  const runnerUp = ranked[1];
  const reasons = selected.map((answer, i) => ({ text: answer.reasons[winner], weight: contributions[i][winner] }))
    .filter((item) => item.text && item.weight > 0).sort((a, b) => b.weight - a.weight).slice(0, 3).map((item) => item.text!);
  const tips: Record<Platform, string> = {
    web: "Web could take the lead if your first users can do the core task in a browser and you need to test changes quickly.",
    ios: "iOS could take the lead if your first paying users use iPhones and need a daily mobile experience.",
    android: "Android could take the lead if most of your first users have Android phones or broad mobile reach matters most.",
  };
  return { winner, scores, reasons, ...verdicts[winner], closeCall: scores[winner] - scores[runnerUp] <= 4 ? tips[runnerUp] : null };
}
