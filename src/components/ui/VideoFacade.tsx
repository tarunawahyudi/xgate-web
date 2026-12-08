"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { events, track } from "@/lib/analytics";

type Props = {
  url: string;
  title: string;
  playLabel: string;
  /** Poster (Server Component Photo) dirender sebelum diklik. */
  poster: React.ReactNode;
};

function youtubeId(url: string) {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m?.[1];
}

/** Pola facade: iframe/video baru dimuat setelah tombol play ditekan. */
export function VideoFacade({ url, title, playLabel, poster }: Props) {
  const [playing, setPlaying] = useState(false);
  const yt = youtubeId(url);

  if (playing) {
    return (
      <div className="aspect-video overflow-hidden rounded-[20px] bg-green-950">
        {yt ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="size-full"
          />
        ) : (
          <video src={url} controls autoPlay playsInline className="size-full" title={title} />
        )}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        setPlaying(true);
        track(events.video);
      }}
      className="group relative block aspect-video w-full overflow-hidden rounded-[20px] text-left"
    >
      {poster}
      <span className="absolute inset-0 grid place-items-center">
        <span className="flex items-center gap-3 rounded-full bg-white py-3 pr-6 pl-3 font-bold text-green-900 shadow-lift transition group-hover:scale-[1.03] group-active:scale-[0.98]">
          <span className="grid size-12 place-items-center rounded-full bg-green-700 text-white">
            <Play className="size-5 translate-x-px fill-current" aria-hidden="true" />
          </span>
          {playLabel}
        </span>
      </span>
    </button>
  );
}
