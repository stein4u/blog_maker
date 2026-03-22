import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button-variants";
import { BlogPostCard } from "@/components/blog-post-card";
import { cn } from "@/lib/utils";
import { getAllPostSummaries } from "@/lib/posts";

export default function HomePage() {
  const recent = getAllPostSummaries().slice(0, 3);

  return (
    <div className="flex flex-1 flex-col">
      <section className="relative overflow-hidden border-b border-border/60 px-4 py-20 sm:px-6 sm:py-28">
        <div
          className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-25"
          aria-hidden
        >
          <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-primary/25 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-5xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Editorial static blog
          </p>
          <h1 className="mt-5 max-w-3xl font-serif text-4xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-5xl sm:leading-[1.1]">
            마크다운으로 쓰고,{" "}
            <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              빌드 한 번에
            </span>{" "}
            배포까지.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            월별 폴더·태그·카테고리를 유지하고, 읽기 좋은 타이포와 여백으로 글을 돋보이게
            했습니다.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/blog" className={cn(buttonVariants({ size: "lg" }), "gap-2 shadow-md")}>
              블로그 보기
              <ArrowRight className="size-4" />
            </Link>
            <Link href="/about" className={buttonVariants({ variant: "outline", size: "lg" })}>
              소개
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-5xl flex-1 px-4 py-14 sm:px-6 sm:py-20">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-serif text-2xl font-semibold tracking-tight">최근 글</h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
                content/posts/연/월/슬러그.md
              </code>
            </p>
          </div>
          <Link
            href="/blog"
            className={cn(buttonVariants({ variant: "ghost" }), "self-start sm:self-auto")}
          >
            전체 보기
          </Link>
        </div>
        {recent.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border bg-card/50 px-6 py-14 text-center text-muted-foreground">
            아직 글이 없습니다. Blog에서 구조를 확인하세요.
          </p>
        ) : (
          <ul className="flex flex-col gap-5">
            {recent.map((post) => (
              <li key={`${post.year}-${post.month}-${post.slug}`}>
                <BlogPostCard post={post} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
