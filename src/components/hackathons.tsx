import { ArrowUpRightIcon } from "@/components/icons";
import { hackathons } from "@/data/hackathons";

export function Hackathons() {
  return (
    <section id="hackathons" className="pb-18">
      <div className="flex flex-col">
        {hackathons.map((h) => (
          <article
            key={h.slug}
            className="ledger-row"
          >
            <div className="flex flex-col items-start gap-1">
              <p className="t-body text-foreground">{h.name}</p>
              <p className="t-label text-muted-foreground">
                {h.org} · {h.period}
              </p>
              <p className="t-label text-muted-foreground">{h.outcome}</p>
            </div>
            <div>
              <p className="t-body text-foreground/85">{h.summary}</p>
              {h.pitchUrl && (
                <a
                  href={h.pitchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="t-label mt-3 inline-flex items-center text-foreground link-line"
                >
                  Watch the pitch<ArrowUpRightIcon className="arrow" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
