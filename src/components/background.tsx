import { education, toolGroups } from "@/data/background";

const metaClass = "t-label text-muted-foreground";

export function Education() {
  return (
    <section id="education" className="pb-18">
      <article className="ledger-row">
        <div className="flex flex-col items-start gap-1">
          <p className="t-body text-foreground">{education.short}</p>
          <p className={metaClass}>{education.period}</p>
        </div>
        <div>
          <h3 className="t-heading text-foreground">{education.degree}</h3>
          <p className="t-body mt-1 text-foreground/85">
            {education.school} · <span className="whitespace-nowrap">{education.grade}</span>
          </p>
          <p className="t-body mt-1 text-muted-foreground">{education.note}</p>
        </div>
      </article>
    </section>
  );
}

export function Tools() {
  return (
    <section id="tools" className="pb-18">
      <dl className="flex flex-col">
        {toolGroups.map((group) => (
          <div
            key={group.label}
            className="ledger-row"
          >
            <dt className={`${metaClass} sm:pt-0.5`}>{group.label}</dt>
            <dd className="t-body text-foreground/85">
              {group.items.join(" · ")}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
