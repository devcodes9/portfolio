import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons";
import Link from "next/link";
import { projects, statusLabel, type ProjectStatus } from "@/data/projects";
import { DemoVideo } from "@/components/demo-video";

const linkClass =
  "relative inline-flex items-center text-foreground link-line before:absolute before:inset-x-0 before:-inset-y-[12px] before:content-['']";

// Status is always a word. The chip's fill only reinforces it: solid when the
// work is out in the world, outlined when it is public code, dashed while in
// progress, quiet for past work (shipped at a job, delivered to a client, or a side project).
const statusClass: Record<ProjectStatus, string> = {
  live: "bg-foreground text-background border-foreground",
  "open-source": "border-foreground text-foreground",
  beta: "border-dashed border-foreground text-foreground",
  shipped: "border-border text-muted-foreground",
  delivered: "border-border text-muted-foreground",
  side: "border-border text-muted-foreground",
};

function StatusMark({ status }: { status: ProjectStatus }) {
  return (
    <span
      className={`t-label font-medium leading-none inline-flex h-[22px] items-center rounded-[4px] border px-1.5 ${statusClass[status]}`}
    >
      {statusLabel[status]}
    </span>
  );
}

const moreLink =
  "t-label mt-6 inline-flex min-h-11 items-center text-foreground link-line";

/** `limit` shows the first few (the home page); the rest sit on /work. */
export function Projects({ limit }: { limit?: number }) {
  const shown = limit ? projects.slice(0, limit) : projects;
  return (
    <section id="projects" className="pb-18">
      <div className="flex flex-col">
        {shown.map((project) => (
          <article
            key={project.slug}
            className="project-row ledger-row"
          >
            <div className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-2.5">
              <StatusMark status={project.status} />
              {project.year && (
                <p className="t-label text-muted-foreground">
                  {project.status === "delivered" || project.status === "shipped" ? project.year : `Since ${project.year}`}
                </p>
              )}
            </div>
            <div className="min-w-0">
              <h3
                className="t-title text-foreground"
              >
                {project.live || project.github ? (
                  <a
                    href={project.live ?? project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {project.title}
                  </a>
                ) : (
                  project.title
                )}
              </h3>
              <p className="t-body mt-3 max-w-[68ch] text-pretty text-foreground/85">
                {project.summary}
              </p>
              {project.result && (
                <p className="t-body font-semibold mt-3 max-w-[68ch] text-pretty text-foreground">
                  {project.result}
                </p>
              )}
              {project.metrics && (
                <div className="mt-5">
                  <p className="t-label text-muted-foreground">What I improved</p>
                  <ul className="t-body mt-2 space-y-1">
                    {project.metrics.map((m) => (
                      <li key={m.label} className="grid grid-cols-[2.5rem_1.75rem_3.5rem_1fr] items-baseline">
                        <span className="tabular-nums text-muted-foreground">{m.before}</span>
                        <span className="text-muted-foreground">
                          <span className="sr-only"> to </span>
                          <ArrowRightIcon className="inline-block h-3.5 w-3.5 align-[-0.125em]" />
                        </span>
                        <strong className="font-semibold tabular-nums text-foreground">{m.after}</strong>
                        <span className="text-foreground/85">{m.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {project.media && <DemoVideo {...project.media} />}
              <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
                <p className="t-mono min-w-0 text-muted-foreground">
                  {project.stack.join(" · ")}
                </p>
                <div className="t-label flex shrink-0 items-center gap-5">
                  {project.beta && (
                    <a href={project.beta} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      TestFlight<ArrowUpRightIcon className="arrow" />
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {project.status === "beta" ? "Site" : "Live"}<ArrowUpRightIcon className="arrow" />
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      GitHub<ArrowUpRightIcon className="arrow" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
      {limit && projects.length > limit && (
        <Link href="/work" className={moreLink}>
          All projects<ArrowRightIcon className="arrow" />
        </Link>
      )}
    </section>
  );
}
