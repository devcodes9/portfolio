import { ArrowUpRightIcon } from "@/components/icons";
import { SectionHeader } from "@/components/section-header";
import { Experience } from "@/components/experience";
import { Education, Tools } from "@/components/background";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "AI software engineer at BuildwayAI. B.Tech from PDEU. Building with TypeScript, Next.js, and Claude.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1100px] px-6 pt-10 pb-20 sm:px-10">
      <div className="t-body max-w-3xl space-y-4 pb-12 pt-4 text-foreground/85">
        <p>
          I&apos;m Dev Dalia, an AI software engineer based in Surat, India.
          I work remotely with{" "}
          <a
            href="https://buildway.ai/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground link-line"
          >
            BuildwayAI
          </a>
          {" "}(Vienna), building Alawyer.ai, an AI legal research platform
          for Europe.
        </p>
        <p>
          Before that, 1.5 years at{" "}
          <a
            href="https://shipmnts.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground link-line"
          >
            Shipmnts
          </a>
          {" "}on full-stack logistics infrastructure, and freelance
          backend work for{" "}
          <a
            href="https://zeiierman.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground link-line"
          >
            Zeiierman Trading
          </a>.
        </p>
        <p>
          B.Tech in Computer Engineering from PDEU (9.81 CGPA). Led the tech
          team at Encode (CS club). Won DotSlash 7.0, one of Gujarat&apos;s
          largest hackathons.
        </p>
      </div>

      <div>
        <SectionHeader label="Experience" />
        <Experience />
      </div>

      <div>
        <SectionHeader label="Education" />
        <Education />
      </div>

      <div>
        <SectionHeader label="Tools" />
        <Tools />
      </div>

      <div>
        <SectionHeader label="Contact" />
        <section className="pb-10">
          <ul className="t-label flex flex-wrap gap-x-6 gap-y-3 text-muted-foreground">
            <li>
              <a
                className="relative inline-flex items-center text-foreground link-line before:absolute before:inset-x-0 before:-inset-y-[14px] before:content-['']"
                href="mailto:devdalia9@gmail.com"
              >
                Email
              </a>
            </li>
            <li>
              <a
                className="relative inline-flex items-center text-foreground link-line before:absolute before:inset-x-0 before:-inset-y-[14px] before:content-['']"
                href="https://github.com/devcodes9"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                className="relative inline-flex items-center text-foreground link-line before:absolute before:inset-x-0 before:-inset-y-[14px] before:content-['']"
                href="https://linkedin.com/in/devdalia"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                className="relative inline-flex items-center text-foreground link-line before:absolute before:inset-x-0 before:-inset-y-[14px] before:content-['']"
                href="https://x.com/devcodes9"
                target="_blank"
                rel="noopener noreferrer"
              >
                X
              </a>
            </li>
            <li>
              <a
                className="relative inline-flex items-center text-foreground link-line before:absolute before:inset-x-0 before:-inset-y-[14px] before:content-['']"
                href="https://discord.com/users/690978747347894383"
                target="_blank"
                rel="noopener noreferrer"
              >
                Discord
              </a>
            </li>
            <li>
              <a
                className="relative inline-flex items-center text-foreground link-line before:absolute before:inset-x-0 before:-inset-y-[14px] before:content-['']"
                href="https://dev-dalia-docs.s3.ap-south-1.amazonaws.com/DEV_DALIA_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Resume
              </a>
            </li>
          </ul>
        </section>
      </div>

      <section className="pb-20">
        <p className="t-body text-foreground/85">
          I love meeting other cool people. Working on something? Hiring? Want a collaborator? Just curious? Or want to chat?{" "}
          <a
            href="https://cal.com/devdalia/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground link-line"
          >
            Hop on a call<ArrowUpRightIcon className="arrow" />
          </a>
          .
        </p>
      </section>
    </div>
  );
}
