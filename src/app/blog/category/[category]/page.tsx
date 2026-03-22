import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogPostCard } from "@/components/blog-post-card";
import { getAllCategories, getPostsByCategory } from "@/lib/posts";
import { fromParam, toParam } from "@/lib/slug";

type PageProps = { params: Promise<{ category: string }> };

export async function generateStaticParams() {
  return getAllCategories().map((category) => ({ category: toParam(category) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const label = fromParam(category);
  return { title: `Category: ${label}` };
}

export default async function CategoryArchivePage({ params }: PageProps) {
  const { category: segment } = await params;
  const category = fromParam(segment);
  const all = getAllCategories();
  if (!all.includes(category)) notFound();

  const posts = getPostsByCategory(category);

  return (
    <div className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6">
      <p className="text-sm text-muted-foreground">
        <Link href="/blog" className="hover:text-foreground">
          Blog
        </Link>{" "}
        / 카테고리
      </p>
      <h1 className="mt-2 font-serif text-3xl font-semibold">{category}</h1>
      <p className="mt-2 text-muted-foreground">{posts.length}개의 글</p>
      <ul className="mt-10 flex flex-col gap-6">
        {posts.map((p) => (
          <li key={`${p.year}-${p.month}-${p.slug}`}>
            <BlogPostCard post={p} />
          </li>
        ))}
      </ul>
    </div>
  );
}
