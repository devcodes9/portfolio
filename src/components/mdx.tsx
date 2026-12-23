import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { Mermaid } from "@/components/mermaid";

export const mdxComponents: MDXComponents = {
  h1: ({ children, id }) => (
    <h1
      id={id}
      className="t-title group mt-12 mb-4 first:mt-0"
    >
      {children}
    </h1>
  ),
  h2: ({ children, id }) => (
    <h2
      id={id}
      className="t-subhead group mt-10 mb-3"
    >
      {children}
    </h2>
  ),
  h3: ({ children, id }) => (
    <h3 id={id} className="t-heading group mt-8 mb-2">
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="t-body text-muted-foreground mb-5">
      {children}
    </p>
  ),
  a: ({ href, children, className }) => {
    // Heading anchor links injected by rehype-autolink-headings.
    if (typeof className === "string" && className.includes("heading-anchor")) {
      return (
        <a
          href={href}
          aria-hidden="true"
          tabIndex={-1}
          className="heading-anchor ml-2 text-muted-foreground/40 no-underline opacity-0 group-hover:opacity-100 hover:text-foreground transition-opacity"
        >
          {children}
        </a>
      );
    }
    // In-page anchor jumps (e.g. manual section links).
    if (href?.startsWith("#")) {
      return (
        <a
          href={href}
          className="text-foreground link-line"
        >
          {children}
        </a>
      );
    }
    const isExternal = href?.startsWith("http");
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground link-line"
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href || "#"} className="text-foreground link-line">
        {children}
      </Link>
    );
  },
  ul: ({ children }) => (
    <ul className="t-body text-muted-foreground mb-5 pl-5 list-disc space-y-1.5">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="t-body text-muted-foreground mb-5 pl-5 list-decimal space-y-1.5">
      {children}
    </ol>
  ),
  li: ({ children }) => <li>{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-border pl-4 my-5 text-muted-foreground italic">
      {children}
    </blockquote>
  ),
  code: ({ children, ...props }) => {
    // Inline code (not inside a pre/code block from rehype-pretty-code)
    const isBlock = typeof children === "object";
    if (isBlock) return <code {...props}>{children}</code>;
    return (
      <code className="font-mono t-small bg-muted px-1.5 py-0.5 rounded-[4px] text-foreground">
        {children}
      </code>
    );
  },
  pre: ({ children, ...props }) => (
    <pre
      className="font-mono t-small rounded-[4px] border border-border overflow-x-auto mb-5 p-4"
      {...props}
    >
      {children}
    </pre>
  ),
  hr: () => <hr className="border-border my-10" />,
  strong: ({ children }) => (
    <strong className="text-foreground font-medium">{children}</strong>
  ),
  img: ({ src, alt }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={typeof src === "string" ? src : ""}
      alt={alt || ""}
      loading="lazy"
      decoding="async"
      className="rounded-[4px] border border-border my-6 w-full"
    />
  ),
  figure: ({ children }) => <figure className="my-6">{children}</figure>,
  figcaption: ({ children }) => (
    <figcaption className="t-small text-muted-foreground text-center mt-2">
      {children}
    </figcaption>
  ),
  table: ({ children }) => (
    <div className="my-6 overflow-x-auto">
      <table className="t-small w-full border-collapse">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead>{children}</thead>,
  tbody: ({ children }) => <tbody>{children}</tbody>,
  tr: ({ children }) => (
    <tr className="border-b border-border">{children}</tr>
  ),
  th: ({ children }) => (
    <th className="text-left font-medium text-foreground py-2 pr-4 align-top">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="text-muted-foreground py-2 pr-4 align-top">
      {children}
    </td>
  ),
  // Custom element emitted by the rehypeMermaid transform for ```mermaid blocks.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  mermaid: ({ chart }: any) => (
    <Mermaid chart={typeof chart === "string" ? chart : ""} />
  ),
};
