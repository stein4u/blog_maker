"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import type { PostSummary } from "@/lib/posts";
import { getCategoryLabel } from "@/lib/post-utils";
import { BlogPostCard } from "@/components/blog-post-card";

type Props = {
  posts: PostSummary[];
};

export function BlogIndexClient({ posts }: Props) {
  const sp = useSearchParams();

  const filtered = useMemo(() => {
    const year = sp.get("year");
    const month = sp.get("month");
    const tag = sp.get("tag");
    const category = sp.get("category");

    return posts.filter((p) => {
      if (year && p.year !== year) return false;
      if (month) {
        const m = month.padStart(2, "0");
        if (p.month !== m) return false;
      }
      if (tag && !p.tags.includes(tag)) return false;
      if (category && getCategoryLabel(p) !== category) return false;
      return true;
    });
  }, [posts, sp]);

  if (filtered.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-border px-4 py-12 text-center text-muted-foreground">
        조건에 맞는 글이 없습니다. 필터를 바꿔 보세요.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-6">
      {filtered.map((post) => (
        <li key={`${post.year}-${post.month}-${post.slug}`}>
          <BlogPostCard post={post} />
        </li>
      ))}
    </ul>
  );
}
