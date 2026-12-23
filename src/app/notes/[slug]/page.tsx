import { ArrowRightIcon } from "@/components/icons";
import { getContentBySlug, getContentSlugs } from "@/lib/content";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

export async function generateStaticParams() {
  const slugs = getContentSlugs("notes");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const result = await getContentBySlug("notes", slug);
  if (!result) return {};

  return {
    title: result.frontmatter.title,
    description: result.frontmatter.description,
  };
}

export default async function NotePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await getContentBySlug("notes", slug);

  if (!result) notFound();

  return (
    <article className="mx-auto max-w-[1100px] px-6 pt-10 pb-20 sm:px-10 [&>*]:max-w-3xl">
      <header className="mb-10">
        <h1 className="t-title mb-3">
          {result.frontmatter.title}
        </h1>
        <p className="t-mono text-muted-foreground">
          {result.frontmatter.date}
        </p>
      </header>

      <div className="prose-custom">{result.content}</div>

      <footer className="mt-16 pt-8 border-t border-border">
        <Link
          href="/notes"
          className="t-mono text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowRightIcon className="arrow-back" />
            Back to notes
        </Link>
      </footer>
    </article>
  );
}
