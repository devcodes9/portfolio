import { getContentList } from "@/lib/content";
import { SectionHeader } from "@/components/section-header";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Writing",
  description: "Blog posts about AI engineering, TypeScript, and building with LLMs.",
};

export default async function WritingPage() {
  const posts = await getContentList("writing");

  return (
    <div className="mx-auto max-w-[1100px] px-6 pt-10 pb-20 sm:px-10">
        <SectionHeader label="Writing" />

        {posts.length === 0 ? (
          <p className="t-body text-muted-foreground">
            No posts yet. Check back soon.
          </p>
        ) : (
          <ul className="max-w-3xl">
            {posts.map((post) => (
              <li key={post.slug} className="border-b border-border">
                <Link
                  href={`/writing/${post.slug}`}
                  className="block py-5 group"
                >
                  <span className="t-title block mb-2 text-foreground link-quiet">
                    {post.title}
                  </span>
                  <span className="t-mono text-muted-foreground block mb-2">
                    {new Date(post.date).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                    {post.tags && post.tags.length > 0 && (
                      <span className="ml-3 text-muted-foreground">
                        {post.tags.join(", ")}
                      </span>
                    )}
                  </span>
                  <span className="t-body text-muted-foreground block">
                    {post.description}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
    </div>
  );
}
