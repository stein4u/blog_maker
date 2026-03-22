import "server-only";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { getCategoryLabel } from "@/lib/post-utils";

export type PostFrontmatter = {
  title: string;
  date: string;
  description?: string;
  category?: string;
  categories?: string[];
  tags?: string[] | string;
};

export type Post = PostFrontmatter & {
  slug: string;
  year: string;
  month: string;
  content: string;
  tags: string[];
};

export type PostSummary = Omit<Post, "content">;

const POSTS_ROOT = path.join(process.cwd(), "content/posts");

function walkMarkdownFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const out: string[] = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walkMarkdownFiles(full));
    else if (e.isFile() && e.name.endsWith(".md")) out.push(full);
  }
  return out;
}

function normalizeTags(raw: PostFrontmatter["tags"]): string[] {
  if (raw == null) return [];
  if (Array.isArray(raw)) return raw.map((t) => String(t).trim()).filter(Boolean);
  return String(raw)
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}

function parsePostFile(filePath: string): Post {
  const relative = path.relative(POSTS_ROOT, filePath);
  const parts = relative.split(path.sep);
  if (parts.length < 3) {
    throw new Error(`Invalid post path (expected content/posts/YYYY/MM/slug.md): ${relative}`);
  }
  const year = parts[0];
  const month = parts[1];
  const slug = path.basename(parts[2]!, ".md");
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const fm = data as PostFrontmatter;
  if (!fm.title || !fm.date) {
    throw new Error(`Missing title or date in ${filePath}`);
  }
  return {
    slug,
    year,
    month,
    content,
    title: fm.title,
    date: typeof fm.date === "string" ? fm.date : String(fm.date),
    description: fm.description,
    category: fm.category,
    categories: fm.categories,
    tags: normalizeTags(fm.tags),
  };
}

export function getAllPosts(): Post[] {
  const files = walkMarkdownFiles(POSTS_ROOT);
  const posts = files.map(parsePostFile);
  posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  return posts;
}

export function getAllPostSummaries(): PostSummary[] {
  return getAllPosts().map(({ content: _c, ...rest }) => rest);
}

export function getPost(year: string, month: string, slug: string): Post | undefined {
  const filePath = path.join(POSTS_ROOT, year, month, `${slug}.md`);
  if (!fs.existsSync(filePath)) return undefined;
  return parsePostFile(filePath);
}

export function getAllTags(): string[] {
  const set = new Set<string>();
  for (const p of getAllPosts()) {
    for (const t of p.tags) set.add(t);
  }
  return [...set].sort((a, b) => a.localeCompare(b));
}

export function getAllCategories(): string[] {
  const set = new Set<string>();
  for (const p of getAllPosts()) {
    set.add(getCategoryLabel(p));
  }
  return [...set].sort((a, b) => a.localeCompare(b));
}

export function getPostsByTag(tag: string): PostSummary[] {
  return getAllPostSummaries().filter((p) => p.tags.includes(tag));
}

export function getPostsByCategory(category: string): PostSummary[] {
  return getAllPostSummaries().filter((p) => getCategoryLabel(p) === category);
}

export function groupPostsByMonth(posts: PostSummary[]): Record<string, PostSummary[]> {
  const map: Record<string, PostSummary[]> = {};
  for (const p of posts) {
    const key = `${p.year}-${p.month}`;
    if (!map[key]) map[key] = [];
    map[key]!.push(p);
  }
  return map;
}

export function uniqueTagsFrom(posts: PostSummary[]): string[] {
  const set = new Set<string>();
  for (const p of posts) {
    for (const t of p.tags) set.add(t);
  }
  return [...set].sort((a, b) => a.localeCompare(b));
}

export function uniqueCategoriesFrom(posts: PostSummary[]): string[] {
  const set = new Set<string>();
  for (const p of posts) {
    set.add(getCategoryLabel(p));
  }
  return [...set].sort((a, b) => a.localeCompare(b));
}
