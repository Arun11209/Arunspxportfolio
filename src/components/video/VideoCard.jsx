import { motion } from "framer-motion";
import { FiPlay } from "react-icons/fi";
import CoverArt from "@/components/ui/CoverArt";

const RATIO = { "16:9": "aspect-video", "9:16": "aspect-[9/16]", "1:1": "aspect-square" };

export default function VideoCard({ video, onOpen, index = 0, tone = "navy" }) {
  const ratio = RATIO[video.aspectRatio] || RATIO["16:9"];
  const dark = tone === "ink" || tone === "navy";

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(video)}
      aria-label={`Play ${video.title}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
      className={`group flex flex-col overflow-hidden rounded-2xl text-left transition-all duration-300 ${
        dark
          ? "border border-white/10 bg-[#121c3a] text-white hover:-translate-y-1 hover:border-indigo-400/50"
          : "card-float text-[#0f172a] hover:-translate-y-1"
      }`}
    >
      <div className={`relative w-full overflow-hidden ${ratio}`}>
        <CoverArt
          src={video.thumbnail}
          videoSrc={video.videoUrl}
          seed={video.title}
          label={video.category}
          variant={dark ? "navy" : "light"}
          imgClassName="group-hover:scale-105"
        />
        <span className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#0f172a] shadow-lg">
            <FiPlay className="ml-0.5 text-xl" />
          </span>
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-black/60 px-2.5 py-0.5 font-mono text-[10px] text-white backdrop-blur-sm">
          {video.aspectRatio}
        </span>
      </div>

      <div className="flex flex-col gap-1.5 p-5">
        <div className="flex items-center justify-between gap-2">
          <span className={`eyebrow ${dark ? "text-indigo-300" : "text-[var(--color-accent)]"}`}>
            {video.category}
          </span>
          <span className={`font-mono text-[11px] ${dark ? "text-slate-400" : "text-slate-400"}`}>
            {video.platform}
          </span>
        </div>
        <h3 className="font-[family-name:var(--font-display)] text-base font-bold leading-snug">
          {video.title}
        </h3>
        {video.description && (
          <p className={`text-sm leading-relaxed line-clamp-2 ${dark ? "text-slate-300/80" : "text-slate-600"}`}>
            {video.description}
          </p>
        )}
      </div>
    </motion.button>
  );
}
