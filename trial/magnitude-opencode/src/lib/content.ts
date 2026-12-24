import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const CONTENT_DIR = path.join(process.cwd(), "src", "content");

export type FrontMatter = Record<string, unknown> & {
  title: string;
  date: string;
  summary: string;
};

export type ContentEntry = {
  slug: string;
  frontmatter: FrontMatter;
  content: string;
};

function readCollection(dir: string): ContentEntry[] {
  const abs = path.join(CONTENT_DIR, dir);
  if (!fs.existsSync(abs)) return [];
  return fs
    .readdirSync(abs)
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(abs, file), "utf8");
      const { data, content } = matter(raw);
      return {
        slug: file.replace(/\.mdx$/, ""),
        frontmatter: data as FrontMatter,
        content,
      };
    })
    .sort((a, b) => (b.frontmatter.date > a.frontmatter.date ? 1 : -1));
}

export function getCollection(dir: string): ContentEntry[] {
  return readCollection(dir);
}

export function getEntry(dir: string, slug: string): ContentEntry | null {
  return readCollection(dir).find((e) => e.slug === slug) ?? null;
}

export const getProjects = () => readCollection("projects");
export const getProject = (slug: string) => getEntry("projects", slug);
export const getAiEntries = () => readCollection("ai");
export const getAiEntry = (slug: string) => getEntry("ai", slug);
export const getWalkthroughs = () => readCollection("walkthroughs");
export const getWalkthrough = (slug: string) => getEntry("walkthroughs", slug);
export const getBlogPosts = () => readCollection("blog");
export const getBlogPost = (slug: string) => getEntry("blog", slug);

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** Extract a YouTube video ID from watch, youtu.be, embed, or shorts URLs. */
export function youtubeId(url: string | undefined): string | null {
  if (!url) return null;
  const patterns = [
    /youtube\.com\/watch\?v=([\w-]{11})/,
    /youtu\.be\/([\w-]{11})/,
    /youtube\.com\/embed\/([\w-]{11})/,
    /youtube\.com\/shorts\/([\w-]{11})/,
  ];
  for (const p of patterns) {
    const m = url.match(p);
    if (m) return m[1];
  }
  return null;
}
