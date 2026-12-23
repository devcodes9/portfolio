import Link from "next/link";
import { siteConfig } from "@/lib/config";

const linkClass =
  "inline-flex min-h-11 items-center hover:text-foreground transition-colors";

export function Footer() {
  return (
    <footer className="mx-auto max-w-[1100px] px-6 sm:px-10">
      <div className="t-label flex flex-col gap-2 border-t border-foreground py-6 text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span>Dev Dalia · Surat, India</span>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5">
          <Link href="/writing" className={linkClass}>Writing</Link>
          <Link href="/work" className={linkClass}>Work</Link>
          <Link href="/oss" className={linkClass}>OSS</Link>
          <Link href="/about" className={linkClass}>About</Link>
          <a href="/feed.xml" className={linkClass}>RSS</a>
          <a href={`mailto:${siteConfig.social.email}`} className={linkClass}>Email</a>
        </nav>
      </div>
    </footer>
  );
}
