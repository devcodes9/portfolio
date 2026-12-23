import { getContentList } from "@/lib/content";
import { Hero } from "@/components/hero";
import { Experience } from "@/components/experience";
import { Projects } from "@/components/projects";
import { Hackathons } from "@/components/hackathons";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons";
import { SectionHeader } from "@/components/section-header";
import { JsonLd } from "@/components/json-ld";
import { homepageGraph } from "@/lib/structured-data";
import { siteConfig } from "@/lib/config";
import { repos } from "@/data/oss";
import Link from "next/link";

const ossLink =
  "text-foreground link-line";

export default async function Home() {
  const allPosts = await getContentList("writing");
  // Hide WIP drafts from the public list. Stubs stay in content/writing/
  // and become visible once their frontmatter status flips to "shipped".
  const posts = allPosts.filter((p) => p.status !== "wip");
  const totalPRs = repos.reduce((sum, r) => sum + r.prs.length, 0);

  return (
    <div className="mx-auto max-w-[1100px] px-6 sm:px-10">
      <JsonLd data={homepageGraph()} />
      <Hero />

      <div>
        <SectionHeader label="Experience" />
        <Experience compact />
      </div>

      <div>
        <SectionHeader label="Projects" />
        <Projects limit={3} />
      </div>

      <div>
        <SectionHeader label="Writing" />
        <section className="pb-18">
          <ul>
            {posts.map((post) => (
              <li key={post.slug} className="border-b border-border">
                <Link href={`/writing/${post.slug}`} className="group block py-5">
                  <p className="t-title text-foreground link-quiet">
                    {post.title}
                  </p>
                  <p className="t-body mt-2 max-w-[68ch] text-muted-foreground">
                    {post.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div>
        <SectionHeader label="Open Source" count={`${totalPRs} merged PRs`} />
        <section className="pb-18">
          <p className="t-lead max-w-[68ch] text-foreground/85">
            Merged pull requests in{" "}
            <a className={ossLink} href="https://github.com/growthbook/growthbook" target="_blank" rel="noopener noreferrer">GrowthBook</a>{" "}
            (YC W20),{" "}
            <a className={ossLink} href="https://github.com/ToolJet/ToolJet" target="_blank" rel="noopener noreferrer">ToolJet</a>,{" "}
            <a className={ossLink} href="https://github.com/formbricks/formbricks" target="_blank" rel="noopener noreferrer">Formbricks</a>{" "}
            and{" "}
            <a className={ossLink} href="https://github.com/usertour/usertour" target="_blank" rel="noopener noreferrer">Usertour</a>
            . I also maintain{" "}
            <a className={ossLink} href="https://github.com/devcodes9/agsearch" target="_blank" rel="noopener noreferrer">agsearch</a>
            .
          </p>
          <Link
            href="/oss"
            className="t-label mt-5 inline-flex min-h-11 items-center text-foreground link-line"
          >
            See every pull request<ArrowRightIcon className="arrow" />
          </Link>
        </section>
      </div>

      <div>
        <SectionHeader label="Hackathons" />
        <Hackathons />
      </div>

      <section className="border-t-2 border-foreground pt-12 pb-24 sm:pt-16">
        <h2 className="t-display-2 max-w-[16ch] text-balance">
          Let&apos;s talk.
        </h2>
        <p className="t-lead mt-5 max-w-[56ch] text-foreground/85">
          I love meeting other cool people. Working on something? Hiring? Want a collaborator?
          Just curious? Or want to chat?
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href={siteConfig.calendar} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
            Book a call<ArrowUpRightIcon className="arrow" />
          </a>
          <a href={`mailto:${siteConfig.social.email}`} className="btn btn-line">
            Email me
          </a>
        </div>
      </section>
    </div>
  );
}
