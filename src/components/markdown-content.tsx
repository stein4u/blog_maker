import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Props = {
  content: string;
};

export function MarkdownContent({ content }: Props) {
  return (
    <article
      className={[
        "prose prose-neutral max-w-none dark:prose-invert",
        "prose-headings:scroll-mt-24 prose-headings:font-serif prose-headings:font-semibold",
        "prose-h2:mt-10 prose-h3:mt-8",
        "prose-a:text-primary prose-a:font-medium prose-a:underline-offset-4 hover:prose-a:underline",
        "prose-code:rounded-md prose-code:bg-muted/90 prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-[0.9em] prose-code:before:content-none prose-code:after:content-none",
        "prose-pre:overflow-x-auto prose-pre:rounded-xl prose-pre:border prose-pre:border-border prose-pre:bg-muted/40 prose-pre:shadow-inner",
        "prose-pre:text-[0.85em] prose-pre:leading-relaxed",
        "prose-blockquote:border-l-primary prose-blockquote:text-muted-foreground",
        "prose-li:marker:text-primary/70",
        "prose-table:text-sm prose-th:border prose-th:border-border prose-td:border prose-td:border-border",
      ].join(" ")}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
    </article>
  );
}
