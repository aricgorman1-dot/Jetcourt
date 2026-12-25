import { BlobError, BlobServiceNotAvailable, BlobUnknownError, get, put } from "@vercel/blob";

/**
 * Anonymous totals of how matches go in the iPhone game, sent only by players who agreed.
 * Adds them to one private file per day. Nothing about the phone or the sender is kept.
 * The game keeps its counts after a 4xx or a 503 and drops them after anything else,
 * so answer 503 only when nothing was added.
 */
const LEVELS = ["Rookie", "Club", "Elite", "Legend"];
/** The same list as FACTS in the game's match_counter.gd. A name that is not here is refused. */
const FACTS = [
  "won", "lost", "tied", "goals", "rival_goals",
  // How many of those matches carried the numbers below.
  "watched", "shots", "saves", "rival_shots", "rival_saves",
  "steal_tries", "bump_tries", "intercept_tries", "fouls_by", "fouls_on",
  // How the player's side won the ball or lost it. A bump that wins it can be bump_won and loose_won.
  "steal_won", "intercept_won", "bump_won", "mate_won", "loose_won", "keeper_saved", "you_blocked", "mate_blocked",
  "steal_early", "steal_covered", "steal_late", "steal_facing", "bump_missed", "intercept_missed", "ran_past",
  "lost_pass", "lost_steal", "lost_knock", "lost_block",
  // Unfinished matches that another one replaced.
  ...["early", "middle", "late"].flatMap((part) => ["ahead", "level", "behind"].map((stand) => `left_${part}_${stand}`)),
];
const COUNTS = new Set(LEVELS.flatMap((level) => [
  ...["match", "cup", "career"].map((mode) => `${mode}.${level}`),
  ...FACTS.map((fact) => `${level}.${fact}`),
]));
const VERSION = /^\d{1,2}(\.\d{1,3}){1,2}$/;
/** The most of one kind the game sends at once. */
const MOST = 9999;
const MAX_BODY = 8192;
const TRIES = 5;

type Counts = Record<string, number>;
/** reports is how many sends arrived. A phone sends at most once a day. */
type Day = { reports: number; versions: Record<string, Counts> };

function parse(text: string): { version: string; counts: Counts } | null {
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return null;
  }
  const { v, version, counts } = (body ?? {}) as Record<string, unknown>;
  if (v !== 1 || typeof version !== "string" || !VERSION.test(version)) return null;
  if (!counts || typeof counts !== "object" || Array.isArray(counts)) return null;
  const entries = Object.entries(counts);
  if (!entries.length) return null;
  const ok = entries.every(([k, n]) => COUNTS.has(k) && Number.isInteger(n) && n >= 1 && n <= MOST);
  return ok ? { version, counts: counts as Counts } : null;
}

const answer = (status: number) => new Response(null, { status });
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

export async function POST(req: Request) {
  const text = await req.text();
  const sent = text.length <= MAX_BODY ? parse(text) : null;
  if (!sent) return answer(400);
  // Previews share the store, so only the live site may write.
  if (!process.env.BLOB_READ_WRITE_TOKEN || process.env.VERCEL_ENV !== "production") return answer(503);

  const path = `match-counts/${new Date().toISOString().slice(0, 10)}.json`;
  for (let i = 0; i < TRIES; i++) {
    let day: Day = { reports: 0, versions: {} };
    let etag: string | undefined;
    try {
      const file = await get(path, { access: "private", useCache: false });
      if (file?.statusCode === 200) {
        day = (await new Response(file.stream).json()) as Day;
        etag = file.blob.etag;
      }
    } catch (err) {
      console.error("match counts read failed", err);
      return answer(503);
    }
    const totals = (day.versions[sent.version] ??= {});
    for (const [k, n] of Object.entries(sent.counts)) totals[k] = (totals[k] ?? 0) + n;
    day.reports += 1;
    try {
      // Two phones can send at once. The write only lands on the version just read.
      await put(path, JSON.stringify(day), {
        access: "private",
        addRandomSuffix: false,
        contentType: "application/json",
        ...(etag ? { allowOverwrite: true, ifMatch: etag } : { allowOverwrite: false }),
      });
      return answer(204);
    } catch (err) {
      // A clear refusal means another phone wrote first and nothing was added. Read again.
      const refused = err instanceof BlobError && !(err instanceof BlobServiceNotAvailable) && !(err instanceof BlobUnknownError);
      if (!refused) {
        console.error("match counts write failed", err);
        return answer(500);
      }
      await wait(40 + Math.random() * 120 * (i + 1));
    }
  }
  return answer(503);
}
