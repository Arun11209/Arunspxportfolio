import { FiPlay } from "react-icons/fi";
import CoverArt from "@/components/ui/CoverArt";

export default function FeaturedVideo({ video, onOpen }) {
  if (!video) return null;
  return (
    <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-white/10 bg-[#121c3a] p-4 sm:p-6 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
      <button
        type="button"
        onClick={() => onOpen(video)}
        aria-label={`Play ${video.title}`}
        className="group relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-[#0b132b]"
      >
        <CoverArt
          src={video.thumbnail}
          videoSrc={video.videoUrl}
          seed={video.title}
          label={video.category}
          variant="navy"
          imgClassName="group-hover:scale-105"
        />
        <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/35">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#0f172a] shadow-xl transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
            <FiPlay className="ml-1 text-2xl sm:text-3xl" />
          </span>
        </span>
      </button>

      <div className="px-2 pb-2 lg:px-0">
        <span className="inline-flex rounded-full border border-indigo-400/40 bg-indigo-500/15 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-indigo-200">
          Featured Reel
        </span>
        <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold leading-snug text-white md:text-3xl">
          {video.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">{video.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {(video.tags || []).map((t) => (
            <span key={t} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200">
              {t}
            </span>
          ))}
        </div>
        <p className="mt-5 font-mono text-xs text-slate-400">
          {video.platform} · {video.aspectRatio}
        </p>
      </div>
    </div>
  );
}
