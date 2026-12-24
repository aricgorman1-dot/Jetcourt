import { site, faqs } from "@/lib/site";
import { getUpdates } from "@/lib/updates";

export const dynamic = "force-static";
export const revalidate = 600;

export async function GET() {
  const text = `# JetCourt

> ${site.description}

## Key facts
- Type: iPhone sports video game about a professional seven-a-side (7v7) sport played on flying brooms
- Platform: iPhone, played in landscape
- Status: out now on the App Store: ${site.appStoreUrl}
- Price: free to download, no ads
- Play: offline against the computer, no account required
- Scoring: two outside gates worth 2 points each, one high center gate worth 3 points
- Match length: two halves of about three minutes, penalty shootout if tied
- Modes: single match, cup, career, guided tutorial, penalty practice as shooter or keeper
- Clubs: six, including Port Azure and Ember Coast
- Difficulty: Rookie, Club, Elite, Legend
- Support: ${site.supportEmail}

## Pages
- [Home](${site.url}/): overview, new features, gameplay
- [How to play](${site.url}/how-to-play): rules, scoring, controls, positions, penalties and levels
- [History](${site.url}/history): how the sport began, Meridian, and the story of each club
- [Updates](${site.url}/updates): news and release notes
- [Support](${site.url}/support): controls, saves, sharing
- [Privacy](${site.url}/privacy): privacy policy

## Questions and answers
${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Latest updates
${(await getUpdates()).map((u) => `- [${u.title}](${site.url}/updates/${u.slug}) (${u.date.slice(0, 10)}): ${u.summary}`).join("\n")}
`;
  return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
