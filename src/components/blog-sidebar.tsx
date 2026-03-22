import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  groupPostsByMonth,
  uniqueCategoriesFrom,
  uniqueTagsFrom,
  type PostSummary,
} from "@/lib/posts";
import { toParam } from "@/lib/slug";

export function BlogSidebar({ posts }: { posts: PostSummary[] }) {
  const byMonth = groupPostsByMonth(posts);
  const monthKeys = Object.keys(byMonth).sort((a, b) => b.localeCompare(a));
  const tags = uniqueTagsFrom(posts);
  const categories = uniqueCategoriesFrom(posts);

  return (
    <aside className="space-y-8 rounded-2xl border border-border/80 bg-card/60 p-5 shadow-sm ring-1 ring-border/30 lg:sticky lg:top-24 lg:self-start">
      <section>
        <h2 className="mb-3 font-serif text-lg font-semibold">월별 아카이브</h2>
        <nav className="flex flex-col gap-1 text-sm">
          {monthKeys.map((key) => {
            const [y, m] = key.split("-");
            return (
              <Link
                key={key}
                href={`/blog?year=${y}&month=${m}`}
                className="rounded-md px-2 py-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                {y}년 {m}월
                <span className="ml-1 text-xs opacity-70">({byMonth[key]!.length})</span>
              </Link>
            );
          })}
        </nav>
      </section>

      <Separator />

      <section>
        <h2 className="mb-3 font-serif text-lg font-semibold">카테고리</h2>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Link key={c} href={`/blog/category/${toParam(c)}`}>
              <Badge variant="secondary" className="font-normal hover:bg-primary/20">
                {c}
              </Badge>
            </Link>
          ))}
        </div>
      </section>

      <Separator />

      <section>
        <h2 className="mb-3 font-serif text-lg font-semibold">태그</h2>
        <div className="flex flex-wrap gap-2">
          {tags.map((t) => (
            <Link key={t} href={`/blog/tag/${toParam(t)}`}>
              <Badge variant="outline" className="font-normal hover:bg-accent">
                {t}
              </Badge>
            </Link>
          ))}
        </div>
      </section>
    </aside>
  );
}
