import { useState } from "react";
import { FiPlay } from "react-icons/fi";
import CoverArt from "@/components/ui/CoverArt";

const RATIO = { "16:9": "aspect-video", "9:16": "aspect-[9/16]", "1:1": "aspect-square" };

export default function VideoPlayer({ video, autoFocusPlay = false, className = "" }) {
  const [playing, setPlaying] = useState(autoFocusPlay);
  const ratio = RATIO[video.aspectRatio] || RATIO["16:9"];
  const isYouTube = video.type === "youtube";

  return (
    <div className={`relative overflow-hidden rounded-2xl bg-[#0b132b] ${ratio} ${className}`}>
      {!playing ? (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play ${video.title}`}
          className="group absolute inset-0 h-full w-full"
        >
          <CoverArt
            src={video.thumbnail}
            seed={video.title}
            label={video.category}
            variant="navy"
            imgClassName="group-hover:scale-105"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/35">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#0f172a] shadow-lg transition-transform duration-300 group-hover:scale-110">
              <FiPlay className="ml-1 text-2xl" />
            </span>
          </span>
        </button>
      ) : isYouTube ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${video.videoUrl}?autoplay=1&rel=0`}
          title={video.title}
          allow="accelerated-sensors; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      ) : (
        <video
          className="absolute inset-0 h-full w-full bg-black"
          src={video.videoUrl}
          poster={video.thumbnail || undefined}
          controls
          autoPlay
          playsInline
          preload="metadata"
        />
      )}
    </div>
  );
}
