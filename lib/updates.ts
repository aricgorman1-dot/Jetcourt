import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

export type Update = {
  slug: string;
  title: string;
  date: string;
  tag: string;
  summary: string;
  html: string;
};

const dir = path.join(process.cwd(), "content", "updates");

export function getUpdates(): Update[] {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
      return {
        slug: file.replace(/\.md$/, ""),
        title: String(data.title),
        date: new Date(data.date).toISOString(),
        tag: String(data.tag ?? "News"),
        summary: String(data.summary ?? ""),
        html: marked.parse(content, { async: false }) as string,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getUpdate(slug: string) {
  return getUpdates().find((u) => u.slug === slug);
}
