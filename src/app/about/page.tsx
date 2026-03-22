import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl flex-1 px-4 py-16 sm:px-6">
      <h1 className="font-serif text-4xl font-semibold tracking-tight">About</h1>
      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert prose-headings:font-serif">
        <p>
          이 사이트는 Next.js App Router와 <code>output: &apos;export&apos;</code>로 빌드된 정적
          블로그입니다. 글은 마크다운으로 작성하며, frontmatter에 제목·날짜·태그·카테고리를
          적습니다.
        </p>
        <p>
          UI는 shadcn/ui 컴포넌트와 Tailwind 위에,{" "}
          <strong className="font-normal text-foreground">따뜻한 용지 톤 + 틸 포인트</strong>를
          기준으로 한 에디토리얼 레이아웃입니다. 본문은 DM Sans, 제목은 Fraunces, 코드는 JetBrains
          Mono를 씁니다.
        </p>
        <h2>폴더 구조</h2>
        <pre className="rounded-xl border border-border bg-muted/50 p-4 font-mono text-sm">
          content/posts/YYYY/MM/slug.md
        </pre>
      </div>
    </div>
  );
}
