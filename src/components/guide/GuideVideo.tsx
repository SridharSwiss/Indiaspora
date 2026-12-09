"use client";

import { opt, optSet } from "@/lib/img";
import { useEffect, useState } from "react";
import { useTr } from "@/lib/i18n/client";
import { getVideo } from "@/lib/videos";

const SITE = "https://www.indiaspora.ch";

export default function GuideVideo({ slug }: { slug: string }) {
  const { tr } = useTr();
  const video = getVideo(slug);
  const [transcript, setTranscript] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open || transcript !== null) return;
    fetch(`/videos/${slug}.txt`)
      .then((r) => (r.ok ? r.text() : ""))
      .then((t) => setTranscript(t))
      .catch(() => setTranscript(""));
  }, [open, transcript, slug]);

  if (!video) return null;
  const src = `/videos/${slug}.mp4`;
  const poster = `/videos/${slug}.jpg`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: video.description,
    thumbnailUrl: [`${SITE}${poster}`],
    uploadDate: video.uploadDate,
    duration: video.duration,
    contentUrl: `${SITE}${src}`,
    embedUrl: `${SITE}${video.page}`,
    inLanguage: "en",
  };

  return (
    <figure className="my-8">
      <div className="overflow-hidden rounded-2xl border border-[#D4B47A]/30 bg-[#140f0a] shadow-lg">
        <video
          className="aspect-video h-auto w-full"
          controls
          preload="none"
          poster={opt(poster, 828)}
          playsInline
          aria-label={tr(video.title)}
        >
          <source src={src} type="video/mp4" />
          <track kind="captions" src={`/videos/${slug}.en.vtt`} srcLang="en" label="English" default />
        </video>
      </div>
      <figcaption className="mt-3 text-sm text-[#F5EDE0]/80">
        <span className="font-serif text-[#D4B47A]">{tr(video.title)}</span>
        <span className="sr-only"> — {tr(video.description)}</span>
      </figcaption>
      <details className="mt-2 text-sm" onToggle={(e) => setOpen((e.target as HTMLDetailsElement).open)}>
        <summary className="cursor-pointer text-[#D4B47A] hover:underline">{tr("Read the transcript")}</summary>
        <div className="mt-2 whitespace-pre-line rounded-xl bg-white/5 p-4 text-[#F5EDE0]/85">
          {transcript === null ? tr("Loading…") : transcript || tr("Transcript not available.")}
        </div>
        <p className="mt-1 text-xs italic opacity-70">{tr("Video narration is in English.")}</p>
      </details>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </figure>
  );
}
