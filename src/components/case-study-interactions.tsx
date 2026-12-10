"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Play, X } from "lucide-react";
import type { MarkdownHeading } from "@/lib/markdown-headings";
import { canOptimizeImage } from "@/lib/image-optimization";

export function ReadingProgress() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    function updateProgress() {
      if (media.matches) return;
      const maximum = document.documentElement.scrollHeight - window.innerHeight;
      const value = maximum > 0 ? Math.min(1, Math.max(0, window.scrollY / maximum)) : 0;
      bar?.style.setProperty("transform", `scaleX(${value})`);
      bar?.setAttribute("aria-valuenow", String(Math.round(value * 100)));
    }

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    media.addEventListener("change", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      media.removeEventListener("change", updateProgress);
    };
  }, []);

  return (
    <div
      ref={progressRef}
      role="progressbar"
      aria-label="Reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
      className="reading-progress fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-emerald motion-reduce:hidden"
      style={{ transform: "scaleX(0)" }}
    />
  );
}

export function CaseStudyTableOfContents({ headings }: { headings: MarkdownHeading[] }) {
  const [activeId, setActiveId] = useState(headings[0]?.id ?? "");

  useEffect(() => {
    if (headings.length < 3) return;
    const elements = headings
      .map(({ id }) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: [0, 0.1, 0.25, 0.5] },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length < 3) return null;

  return (
    <nav aria-label="On this page" className="rounded-3xl border border-ink/8 bg-white p-5 shadow-sm">
      <p className="eyebrow text-violet">ON THIS PAGE</p>
      <ol className="mt-3 space-y-1">
        {headings.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              aria-current={activeId === heading.id ? "location" : undefined}
              className={`block min-h-11 rounded-lg px-3 py-2 text-sm leading-5 transition-colors ${
                activeId === heading.id ? "bg-emerald/10 font-semibold text-emerald-900" : "text-slate-600 hover:bg-mist hover:text-ink"
              }`}
            >
              {heading.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ScreenshotLightbox({
  screenshots,
  projectTitle,
}: {
  screenshots: string[];
  projectTitle: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
      closeButtonRef.current?.focus();
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  function closeLightbox() {
    if (dialogRef.current?.open) dialogRef.current.close();
    setActiveIndex(null);
  }

  function handleDialogKeyDown(event: React.KeyboardEvent<HTMLDialogElement>) {
    if (activeIndex === null) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setActiveIndex((activeIndex + 1) % screenshots.length);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveIndex((activeIndex - 1 + screenshots.length) % screenshots.length);
    }
  }

  if (screenshots.length === 0) return null;

  return (
    <>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {screenshots.map((screenshot, index) => (
          <button
            key={`${screenshot}-${index}`}
            ref={(element) => {
              if (activeIndex === index) triggerRef.current = element;
            }}
            type="button"
            onClick={(event) => {
              triggerRef.current = event.currentTarget;
              setActiveIndex(index);
            }}
            aria-label={`Open ${projectTitle} screenshot ${index + 1} of ${screenshots.length}`}
            className="group relative block min-h-11 aspect-[4/3] overflow-hidden rounded-2xl border border-ink/8 bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2"
          >
            <Image
              src={screenshot}
              alt={`${projectTitle} screenshot ${index + 1}`}
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
              unoptimized={!canOptimizeImage(screenshot)}
            />
          </button>
        ))}
      </div>
      <dialog
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-lightbox-title"
        aria-describedby="case-study-lightbox-caption"
        onClose={() => {
          setActiveIndex(null);
          requestAnimationFrame(() => triggerRef.current?.focus());
        }}
        onKeyDown={handleDialogKeyDown}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeLightbox();
        }}
        className="m-auto max-h-[92dvh] w-[min(94vw,1100px)] overflow-visible rounded-3xl border-0 bg-transparent p-0 text-ink backdrop:bg-ink/85"
      >
        {activeIndex !== null && (
          <div className="overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl">
            <div className="flex min-h-14 items-center justify-between gap-3 bg-ink px-4 py-2 text-white sm:px-5">
              <div className="min-w-0">
                <h2 id="case-study-lightbox-title" className="truncate text-sm font-semibold">{projectTitle}</h2>
                <p id="case-study-lightbox-caption" className="text-xs text-white/70">Screenshot {activeIndex + 1} of {screenshots.length}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button type="button" aria-label="Previous screenshot" onClick={() => setActiveIndex((activeIndex - 1 + screenshots.length) % screenshots.length)} className="grid size-11 place-items-center rounded-full border border-white/20 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald">
                  <ArrowLeft size={17} />
                </button>
                <button type="button" aria-label="Next screenshot" onClick={() => setActiveIndex((activeIndex + 1) % screenshots.length)} className="grid size-11 place-items-center rounded-full border border-white/20 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald">
                  <ArrowRight size={17} />
                </button>
                <button ref={closeButtonRef} type="button" aria-label="Close screenshot viewer" onClick={closeLightbox} className="grid size-11 place-items-center rounded-full border border-white/20 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald">
                  <X size={17} />
                </button>
              </div>
            </div>
            <div className="relative mx-auto h-[min(72dvh,760px)] w-full bg-ink">
              <Image
                src={screenshots[activeIndex]}
                alt={`${projectTitle} screenshot ${activeIndex + 1}`}
                fill
                sizes="94vw"
                className="object-contain"
                unoptimized={!canOptimizeImage(screenshots[activeIndex])}
              />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

function getEmbedUrl(rawUrl: string): string | null {
  try {
    const url = new URL(rawUrl);
    const hostname = url.hostname.toLowerCase();
    if (hostname === "youtu.be") {
      const videoId = url.pathname.split("/").filter(Boolean)[0];
      return videoId ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}` : null;
    }
    if (hostname === "youtube.com" || hostname === "www.youtube.com" || hostname === "youtube-nocookie.com" || hostname === "www.youtube-nocookie.com") {
      const videoId = url.searchParams.get("v") ?? url.pathname.match(/^\/embed\/([^/]+)/)?.[1];
      return videoId ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}` : null;
    }
    if (hostname === "loom.com" || hostname === "www.loom.com") {
      const videoId = url.pathname.match(/^\/(?:share|embed)\/([^/]+)/)?.[1];
      return videoId ? `https://www.loom.com/embed/${encodeURIComponent(videoId)}` : null;
    }
  } catch {
    return null;
  }
  return null;
}

export function DemoVideoEmbed({ videoUrl, projectTitle }: { videoUrl: string; projectTitle: string }) {
  const [loaded, setLoaded] = useState(false);
  const embedUrl = getEmbedUrl(videoUrl);

  return (
    <div className="mt-5 space-y-3">
      {embedUrl && (loaded ? (
        <div className="aspect-video overflow-hidden rounded-2xl border border-ink/10 bg-ink">
          <iframe
            src={embedUrl}
            title={`${projectTitle} demo video`}
            className="size-full"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      ) : (
        <button type="button" onClick={() => setLoaded(true)} className="group relative flex aspect-video min-h-11 w-full items-center justify-center overflow-hidden rounded-2xl border border-ink/10 bg-[linear-gradient(135deg,#0b1020,#111a3a_58%,#302052)] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2">
          <span aria-hidden="true" className="absolute -left-8 top-1/4 size-48 rounded-full bg-emerald/15 blur-3xl" />
          <span className="relative grid size-14 place-items-center rounded-full border border-white/25 bg-white/10 transition-transform group-hover:scale-105 motion-reduce:transition-none">
            <Play size={22} fill="currentColor" />
          </span>
          <span className="sr-only">Load and play demo video for {projectTitle}</span>
          <span className="absolute bottom-4 left-4 eyebrow text-white/80">DEMO VIDEO / LOAD ON REQUEST</span>
        </button>
      ))}
      <a href={videoUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-sm font-semibold text-emerald-900 underline underline-offset-4 hover:text-ink">
        Open demo video in a new tab
      </a>
    </div>
  );
}
