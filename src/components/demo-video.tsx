"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/**
 * A short muted demo loop, closed by default so the project list stays a list.
 * "Watch demo" opens it in place. It plays only while on screen, never on its
 * own for visitors who ask for reduced motion, and Pause/Play stays in reach.
 */
export function DemoVideo({
  video,
  poster,
  alt,
  width,
  height,
  duration,
}: {
  video: string;
  poster: string;
  alt: string;
  width: number;
  height: number;
  duration?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [open, setOpen] = useState(false);
  // Keep keyboard focus on the control that swaps in, never on the page body.
  const [touched, setTouched] = useState(false);
  const stopped = reduced || paused;

  useEffect(() => {
    const el = ref.current;
    if (!el || !open) return;
    if (stopped) {
      el.pause();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [stopped, open]);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      setPaused(false);
      el.play().catch(() => {});
    } else {
      setPaused(true);
      el.pause();
    }
  };

  const textButton =
    "cursor-pointer uppercase text-foreground link-line";

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => {
          setTouched(true);
          setOpen(true);
        }}
        autoFocus={touched}
        aria-expanded={false}
        className="t-body font-medium mt-5 inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-[4px] border border-foreground px-3.5 text-foreground transition-colors hover:bg-foreground hover:text-background"
      >
        <svg aria-hidden="true" viewBox="0 0 10 12" className="h-3 w-2.5" fill="currentColor">
          <path d="M0 0l10 6-10 6z" />
        </svg>
        Watch demo{duration ? ` (${duration})` : ""}
      </button>
    );
  }

  return (
    <figure className="mt-6">
      <div className="overflow-hidden rounded-[4px] border border-foreground bg-[#1e1f31]">
        <video
          ref={ref}
          src={video}
          poster={poster}
          width={width}
          height={height}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={alt}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onClick={toggle}
          className="block h-auto w-full cursor-pointer"
        />
      </div>
      <figcaption className="t-label mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 text-muted-foreground">
        <span className="max-w-[60ch]">{alt}</span>
        <span className="flex shrink-0 items-center gap-5">
          <button
            type="button"
            onClick={toggle}
            autoFocus
            aria-pressed={!playing}
            className={textButton}
          >
            {playing ? "Pause" : "Play"}
          </button>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-expanded={true}
            className={textButton}
          >
            Close
          </button>
        </span>
      </figcaption>
    </figure>
  );
}
