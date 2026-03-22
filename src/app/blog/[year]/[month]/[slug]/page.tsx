import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button-variants";
import { MarkdownContent } from "@/components/markdown-content";
import { Separator } from "@/components/ui/separator";
import { getAllPosts, getPost } from "@/lib/posts";
import { getCategoryLabel } from "@/lib/post-utils";
import { toParam } from "@/lib/slug";
import { cn } from "@/lib/utils";

type PageProps = {
  params: Promise<{ year: string; month: string; slug: string }>;
};

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({
    year: p.year,
    month: p.month,
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { year, month, slug } = await params;
  const post = getPost(year, month, slug);
  if (!post) return { title: "Not found" };
  return {
    title: post.title,
    description: post.description,
  };
}

function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("ko", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { year, month, slug } = await params;
  const post = getPost(year, month, slug);
  if (!post) notFound();

  const category = getCategoryLabel(post);

  return (
    <article className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6">
      <div className="mb-6">
        <Link
          href="/blog"
          className={cn(
            buttonVariants({ variant: "ghost", size: "sm" }),
            "-ml-2 text-muted-foreground"
          )}
        >
          ← Blog
        </Link>
      </div>
      <header className="border-b border-border pb-8">
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden>·</span>
          <span>
            {post.year}-{post.month}
          </span>
        </div>
        <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-foreground">
          {post.title}
        </h1>
        {post.description ? (
          <p className="mt-4 text-lg text-muted-foreground">{post.description}</p>
        ) : null}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">카테고리</span>
          <Link href={`/blog/category/${toParam(category)}`}>
            <Badge>{category}</Badge>
          </Link>
        </div>
        {post.tags.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="w-full text-sm text-muted-foreground sm:w-auto">태그</span>
            {post.tags.map((t) => (
              <Link key={t} href={`/blog/tag/${toParam(t)}`}>
                <Badge variant="outline">{t}</Badge>
              </Link>
            ))}
          </div>
        ) : null}
      </header>
      <div className="py-10">
        <MarkdownContent content={post.content} />
      </div>
      <Separator className="my-8" />
      <div className="flex justify-between gap-4">
        <Link href="/blog" className={buttonVariants({ variant: "outline" })}>
          목록으로
        </Link>
      </div>
    </article>
  );
}
