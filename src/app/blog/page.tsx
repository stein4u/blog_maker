import { Suspense } from "react";
import type { Metadata } from "next";
import { BlogIndexClient } from "@/components/blog-index-client";
import { BlogSidebar } from "@/components/blog-sidebar";
import { getAllPostSummaries } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
};

export default function BlogPage() {
  const posts = getAllPostSummaries();

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-12 sm:px-6">
      <header className="mb-10">
        <h1 className="font-serif text-4xl font-semibold tracking-tight">Blog</h1>
        <p className="mt-2 text-muted-foreground">
          월별 아카이브와 태그·카테고리로 글을 찾을 수 있습니다. URL 쿼리로 목록을 좁힐 수
          있어요.
        </p>
      </header>
      <div className="grid flex-1 gap-10 lg:grid-cols-[240px_1fr]">
        <BlogSidebar posts={posts} />
        <div>
          <Suspense
            fallback={<p className="text-muted-foreground">불러오는 중…</p>}
          >
            <BlogIndexClient posts={posts} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
