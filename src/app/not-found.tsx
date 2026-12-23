import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1100px] px-6 pt-16 pb-28 sm:px-10 sm:pt-24">
      <h1 className="t-display">404</h1>
      <p className="t-lead mt-5 text-foreground/85">This page doesn&apos;t exist, or it moved.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-solid">Home</Link>
        <Link href="/work" className="btn btn-line">Projects</Link>
        <Link href="/writing" className="btn btn-line">Writing</Link>
      </div>
    </div>
  );
}
