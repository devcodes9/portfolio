import { SectionHeader } from "@/components/section-header";
import { repos } from "@/data/oss";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Open Source",
  description: "Merged open source pull requests in GrowthBook, ToolJet, Formbricks and Usertour.",
};

function StarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279L12 19.771l-7.416 3.642 1.48-8.279L0 9.306l8.332-1.151z" />
    </svg>
  );
}

// GitHub's own star display style: 7800 -> "7.8k", 12300 -> "12.3k", 2000 -> "2k".
function formatStars(n: number): string {
  if (n < 1000) return String(n);
  return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k`;
}

// Live star count, refreshed daily. Falls back to the hardcoded value on failure.
async function getStars(repo: string, fallback: string): Promise<string> {
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 86400 },
    });
    if (!res.ok) return fallback;
    const data = (await res.json()) as { stargazers_count: number };
    return formatStars(data.stargazers_count);
  } catch {
    return fallback;
  }
}

// "feat: duplicate fact table" -> "Duplicate fact table". The type has its own column.
function plainTitle(title: string): string {
  const text = title.replace(/^\w+:\s*/, "");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

const meta = "t-label text-muted-foreground";

export default async function OSSPage() {
  const totalPRs = repos.reduce((sum, r) => sum + r.prs.length, 0);
  const stars = await Promise.all(repos.map((r) => getStars(r.name, r.stars)));

  return (
    <div className="mx-auto max-w-[1100px] px-6 pt-10 pb-20 sm:px-10">
      <SectionHeader label="Open Source" count={`${totalPRs} merged PRs`} />

      <div className="flex flex-col">
        {repos.map((repo, i) => (
          <article
            key={repo.name}
            className="ledger-row"
          >
            <div className="flex flex-col items-start gap-1">
              <h3 className="t-heading text-foreground">
                <a
                  href={`https://github.com/${repo.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line"
                >
                  {repo.label}
                </a>
              </h3>
              <p className="t-small text-muted-foreground">{repo.description}</p>
              <p className={`flex items-center gap-1.5 ${meta}`}>
                <StarIcon className="h-3 w-3" />
                {stars[i]} <span className="sr-only">stars on GitHub</span>
              </p>
            </div>
            <ul className="sm:-mt-2">
              {repo.prs.map((pr) => (
                <li key={pr.number}>
                  <a
                    href={pr.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid min-h-11 grid-cols-[1fr_auto_56px] items-baseline gap-x-4 py-2.5 sm:grid-cols-[1fr_72px_64px]"
                  >
                    <span className="t-body text-foreground link-quiet">
                      {plainTitle(pr.title)}
                    </span>
                    <span className={meta}>{pr.type}</span>
                    <span className={`text-right ${meta}`}>#{pr.number}</span>
                  </a>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
