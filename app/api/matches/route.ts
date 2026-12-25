import { BlobError, BlobServiceNotAvailable, BlobUnknownError, get, put } from "@vercel/blob";

/**
 * Anonymous counts of finished matches from the iPhone game, sent only by players who agreed.
 * Adds them to one private file per day. Nothing about the phone or the sender is kept.
 * The game keeps its counts after a 4xx or a 503 and drops them after anything else,
 * so answer 503 only when nothing was added.
 */
const COUNT = /^(match|cup|career)\.(Rookie|Club|Elite|Legend)$/;
const VERSION = /^\d{1,2}(\.\d{1,3}){1,2}$/;
/** The most of one kind the game sends at once. */
const MOST = 999;
const MAX_BODY = 1024;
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
  const ok = entries.every(([k, n]) => COUNT.test(k) && Number.isInteger(n) && n >= 1 && n <= MOST);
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
