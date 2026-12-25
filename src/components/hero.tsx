import Image from "next/image";
import { ArrowUpRightIcon, DiscordIcon, GitHubIcon, LinkedInIcon, MailIcon, XIcon } from "@/components/icons";
import { siteConfig } from "@/lib/config";

// Icon only, so every link looks the same ("X" has no name that differs from its
// logo). The ::before makes a 44px tap target around the 20px icon.
const socialLink =
  "relative inline-flex transition-colors hover:text-foreground before:absolute before:-inset-3 before:content-['']";

export function Hero() {
  return (
    <section className="pt-10 pb-16 sm:pt-14 sm:pb-20">
      <div className="grid items-start gap-10 sm:grid-cols-[1fr_200px] sm:gap-14">
        <div>
          <p className="t-label font-medium mb-7 inline-flex min-h-8 items-center gap-2.5 rounded-[4px] border border-foreground px-3 py-1 text-foreground">
            <span aria-hidden="true" className="status-dot" />
            Open to work: full-time or contract
          </p>
          <h1 className="t-display text-balance">
            Hi, I&apos;m
            <span className="block">Dev Dalia.</span>
          </h1>
          <p className="t-label mt-6 text-muted-foreground">
            AI software engineer · Remote, Europe
          </p>
          <p className="t-lead mt-7 max-w-[600px] text-foreground/85 text-pretty">
            I build AI products end to end: the agent, the retrieval behind it, the evals that show it
            works, and the billing, auth and interface around it. Right now that&apos;s{" "}
            <strong className="font-semibold text-foreground">Alawyer.ai</strong>, an AI legal research
            platform at <strong className="font-semibold text-foreground">BuildwayAI</strong>. Before
            that, 1.5 years on core platform work at{" "}
            <strong className="font-semibold text-foreground">Shipmnts</strong>.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={siteConfig.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-solid"
            >
              Resume<ArrowUpRightIcon className="arrow" />
            </a>
            <a
              href={siteConfig.calendar}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-line"
            >
              Book a call<ArrowUpRightIcon className="arrow" />
            </a>
          </div>

          <div className="mt-7 flex gap-6 text-muted-foreground">
            <a className={socialLink} title="GitHub" href={siteConfig.social.github} target="_blank" rel="noopener noreferrer">
              <GitHubIcon className="h-5 w-5 shrink-0" />
              <span className="sr-only">GitHub</span>
            </a>
            <a className={socialLink} title="LinkedIn" href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedInIcon className="h-5 w-5 shrink-0" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a className={socialLink} title="X" href={siteConfig.social.x} target="_blank" rel="noopener noreferrer">
              <XIcon className="h-5 w-5 shrink-0" />
              <span className="sr-only">X</span>
            </a>
            <a className={socialLink} title="Discord" href={siteConfig.social.discord} target="_blank" rel="noopener noreferrer">
              <DiscordIcon className="h-5 w-5 shrink-0" />
              <span className="sr-only">Discord</span>
            </a>
            <a className={socialLink} title="Email" href={`mailto:${siteConfig.social.email}`}>
              <MailIcon className="h-5 w-5 shrink-0" />
              <span className="sr-only">Email</span>
            </a>
          </div>
        </div>
        <Image
          src="/headshot.png"
          alt="Dev Dalia"
          width={200}
          height={200}
          className="order-first h-24 w-24 rounded-full border border-foreground object-cover sm:order-none sm:h-[200px] sm:w-[200px]"
          priority
        />
      </div>
    </section>
  );
}
