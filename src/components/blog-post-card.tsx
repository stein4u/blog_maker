import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { PostSummary } from "@/lib/posts";
import { getCategoryLabel } from "@/lib/post-utils";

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

export function BlogPostCard({ post }: { post: PostSummary }) {
  const href = `/blog/${post.year}/${post.month}/${post.slug}`;
  const category = getCategoryLabel(post);

  return (
    <Link href={href} className="group block">
      <Card className="h-full overflow-hidden rounded-2xl border border-border/80 bg-card/80 shadow-sm ring-1 ring-border/40 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-lg hover:ring-primary/20">
        <CardHeader className="space-y-2 pb-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden className="text-border">
              ·
            </span>
            <span className="font-mono tabular-nums">
              {post.year}-{post.month}
            </span>
            <Badge variant="secondary" className="font-normal">
              {category}
            </Badge>
          </div>
          <CardTitle className="font-serif text-xl font-semibold leading-snug transition-colors group-hover:text-primary">
            {post.title}
          </CardTitle>
          {post.description ? (
            <CardDescription className="line-clamp-2 text-[15px] leading-relaxed">
              {post.description}
            </CardDescription>
          ) : null}
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2 border-t border-border/50 bg-muted/20 pt-4">
          {post.tags.map((t) => (
            <Badge key={t} variant="outline" className="text-xs font-normal">
              {t}
            </Badge>
          ))}
        </CardContent>
      </Card>
    </Link>
  );
}
