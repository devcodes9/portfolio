import { ArrowRightIcon } from "@/components/icons";
import Link from "next/link";
import { experience } from "@/data/experience";

const moreLink =
  "t-label mt-6 inline-flex min-h-11 items-center text-foreground link-line";

/** `compact` keeps one line per job (the home page); /about has the detail. */
export function Experience({ compact = false }: { compact?: boolean }) {
  return (
    <section id="experience" className="pb-18">
      <div className="flex flex-col">
        {experience.map((item) => (
          <article
            key={`${item.company}-${item.role}`}
            className="ledger-row"
          >
            <div className="flex flex-col items-start gap-1">
              {item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="t-body text-foreground link-line"
                >
                  {item.company}
                </a>
              ) : (
                <p className="t-body text-foreground">{item.company}</p>
              )}
              <p className="t-label text-muted-foreground">
                {item.period}
              </p>
              {!compact && (
                <>
                  <p className="t-label text-muted-foreground">{item.type}</p>
                  <p className="t-label text-muted-foreground">{item.location}</p>
                </>
              )}
            </div>
            <div>
              <h3 className="t-heading text-foreground">{item.role}</h3>
              <p className="t-body mt-1 text-foreground/85">{item.summary}</p>
              {compact && item.result && (
                <p className="t-body mt-2 font-semibold text-pretty text-foreground">{item.result}</p>
              )}
              {!compact && (
                <p className="t-body mt-2 max-w-[72ch] text-pretty text-muted-foreground">
                  {item.impact}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
      {compact && (
        <Link href="/about" className={moreLink}>
          What I did in each role<ArrowRightIcon className="arrow" />
        </Link>
      )}
    </section>
  );
}
