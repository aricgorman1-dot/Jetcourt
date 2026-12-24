import { get, put } from "@vercel/blob";
import { unstable_cache } from "next/cache";
import type { Update } from "@/lib/updates";

const APP_ID = "6850392853";
const BUNDLE_ID = "games.jetcourt.matchday";
const LOOKUP = process.env.APP_STORE_LOOKUP_URL ?? `https://itunes.apple.com/lookup?id=${APP_ID}`;
// Apple updates each country's listing at its own pace, hours apart at times. The newest answer wins.
const COUNTRIES = ["us", "gb", "ca"];
const HISTORY = "releases.json";

export type Release = { version: string; date: string; notes: string; first: boolean };

type Listing = {
  bundleId?: string;
  version?: string;
  releaseDate?: string;
  currentVersionReleaseDate?: string;
  releaseNotes?: string;
};

/**
 * The version people can download right now. Apple's public listing only changes
 * once an update is approved and released, so review and TestFlight never show.
 */
async function liveRelease(): Promise<Release> {
  const answers = await Promise.allSettled(COUNTRIES.map(listing));
  const found = answers.flatMap((a) => (a.status === "fulfilled" ? [a.value] : []));
  if (!found.length) throw (answers[0] as PromiseRejectedResult).reason;
  return found.reduce((best, r) => (byVersion(r.version, best.version) > 0 ? r : best));
}

const byVersion = (a: string, b: string) => a.localeCompare(b, "en", { numeric: true });

async function listing(country: string): Promise<Release> {
  // Apple's cache keeps the answer to one exact address for most of a day, empty ones too. A new address each time gets the current listing.
  const url = new URL(LOOKUP);
  url.searchParams.set("country", country);
  url.searchParams.set("t", String(Date.now()));
  const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`App Store lookup answered ${res.status}`);
  const { results } = (await res.json()) as { results?: Listing[] };
  const app = results?.find((r) => r.bundleId === BUNDLE_ID);
  // Apple can answer with an empty list for an app that is on sale.
  if (!app?.version || !app.currentVersionReleaseDate) throw new Error("App Store lookup had no listing");
  return {
    version: app.version,
    date: new Date(app.currentVersionReleaseDate).toISOString(),
    notes: (app.releaseNotes ?? "").trim(),
    // Apple asks for "What's New" text on every version except the first.
    first: !app.releaseNotes?.trim(),
  };
}

async function readHistory(): Promise<Release[]> {
  const file = await get(HISTORY, { access: "private", useCache: false });
  if (!file || file.statusCode !== 200) return [];
  return (await new Response(file.stream).json()) as Release[];
}

/** Apple only reports the current version, so earlier ones are kept in the Blob store. */
async function collect(): Promise<Release[]> {
  const stored = process.env.BLOB_READ_WRITE_TOKEN
    ? await readHistory().catch((err) => {
        console.error("release history read failed", err);
        return null;
      })
    : null;
  const history = stored ?? [];

  let live: Release;
  try {
    live = await liveRelease();
  } catch (err) {
    // Without a history to fall back on, fail so the last good result is kept.
    if (!history.length) throw err;
    console.error("App Store lookup failed", err);
    return history;
  }

  const known = history.find((r) => r.version === live.version);
  if (known && known.date === live.date && known.notes === live.notes) return history;
  const next = [live, ...history.filter((r) => r.version !== live.version)];
  // Never write after a failed read (it would erase the history) or from a preview.
  if (stored && process.env.VERCEL_ENV === "production") {
    await put(HISTORY, JSON.stringify(next), {
      access: "private",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
    }).catch((err) => console.error("release history write failed", err));
  }
  return next;
}

const cached = unstable_cache(collect, ["app-store-releases"], { revalidate: 600 });

export async function getReleases(): Promise<Release[]> {
  try {
    return await cached();
  } catch (err) {
    console.error("releases unavailable", err);
    return [];
  }
}

/** True once this version, or a later one, is on the App Store. */
export async function hasShipped(version: string) {
  return (await getReleases()).some((r) => byVersion(r.version, version) >= 0);
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function releaseToUpdate(r: Release): Update {
  const how = r.first
    ? "JetCourt is on the App Store for iPhone."
    : "Open JetCourt in the App Store and press Update to get it.";
  const line = r.notes.split("\n").map((l) => l.trim()).find(Boolean)?.replace(/^[-•*]\s*/, "");
  const summary = !line ? how : line.length > 160 ? `${line.slice(0, 157).trimEnd()}...` : line;
  const notes = r.notes
    .split(/\n\s*\n/)
    .filter((p) => p.trim())
    .map((p) => `<p>${esc(p.trim()).replace(/\n/g, "<br>")}</p>`)
    .join("");
  return {
    slug: `version-${r.version.replace(/[^0-9A-Za-z]+/g, "-")}`,
    title: r.first ? "JetCourt is out now" : `Version ${r.version} is out`,
    date: r.date,
    tag: "Release",
    summary,
    html: `${notes}<p>${how}</p>`,
  };
}
