import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { getReleases, releaseToUpdate } from "@/lib/releases";

export type Update = {
  slug: string;
  title: string;
  date: string;
  tag: string;
  summary: string;
  html: string;
};

const dir = path.join(process.cwd(), "content", "updates");

function getPosts(): (Update & { version?: string })[] {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
      return {
        version: data.version === undefined ? undefined : String(data.version),
        slug: file.replace(/\.md$/, ""),
        title: String(data.title),
        date: new Date(data.date).toISOString(),
        tag: String(data.tag ?? "News"),
        summary: String(data.summary ?? ""),
        html: marked.parse(content, { async: false }) as string,
      };
    });
}

/** Written posts plus one entry per App Store release. A post with a matching `version` replaces the automatic entry. */
export async function getUpdates(): Promise<Update[]> {
  const posts = getPosts();
  const written = new Set(posts.map((p) => p.version));
  const releases = (await getReleases()).filter((r) => !written.has(r.version)).map(releaseToUpdate);
  return [...posts, ...releases].sort((a, b) => b.date.localeCompare(a.date));
}

export async function getUpdate(slug: string) {
  return (await getUpdates()).find((u) => u.slug === slug);
}
