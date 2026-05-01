"use client";

import { useState } from "react";

export default function VideoPlayer({ thumbnail }) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (isPlaying) {
    return (
      <iframe
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="absolute inset-0 h-full w-full"
        referrerPolicy="strict-origin-when-cross-origin"
        src="https://www.youtube.com/embed/A-JaPbwt_KQ?si=sTakX0jq7YqoaM7p&autoplay=1"
        title="YouTube video player"
      />
    );
  }

  return (
    <button
      aria-label="Play TurnUpz video"
      className="group absolute inset-0 flex cursor-pointer items-center justify-center bg-[#1c2025]"
      onClick={() => setIsPlaying(true)}
      type="button"
    >
      <img
        alt="Cinematic wide shot of a high-energy music festival crowd with vibrant stage lights."
        className="absolute inset-0 h-full w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
        src={thumbnail}
      />
      <span className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border border-[#a0caff]/40 bg-[#4da6ff]/20 backdrop-blur-md transition-transform group-hover:scale-110">
        <span className="material-symbols-outlined text-5xl text-[#a0caff]">
          play_arrow
        </span>
      </span>
    </button>
  );
}
