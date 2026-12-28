// Video portfolio data — uses real local covers in /public/assets/covers/.

export const videoCategories = [
  "All",
  "Brand Campaigns",
  "Product Videos",
  "Instagram Reels",
  "AI Promos",
];

export const videos = [
  {
    id: "video-001",
    title: "TIRI Systems — Product Brand Film",
    category: "Brand Campaigns",
    platform: "Instagram / Website",
    aspectRatio: "16:9",
    type: "file",
    videoUrl: "/assets/videos/tiri-brand-film.mp4",
    thumbnail: "/assets/covers/film-studio.jpg",
    description:
      "Product brand film produced for TIRI Systems / Tiri Innovative — concept, creative direction and tight on-brand pacing.",
    featured: true,
    tags: ["Tiri Innovative", "Brand Film", "Commercial"],
  },
  {
    id: "video-002",
    title: "Makphalt — Commercial Promo Reel Concept",
    category: "Instagram Reels",
    platform: "Instagram / Reels",
    aspectRatio: "9:16",
    type: "file",
    videoUrl: "/assets/videos/tiri-brand-film.mp4",
    thumbnail: "/assets/covers/analytics-workspace.jpg",
    description:
      "Commercial promo reel cut and pacing showcase — built for high-retention mobile feeds and muted auto-play readability.",
    featured: false,
    tags: ["Makphalt", "Promo Reel", "Social"],
  },
  {
    id: "video-003",
    title: "Fanbe — AI-Assisted Product Promo",
    category: "AI Promos",
    platform: "Instagram / LinkedIn",
    aspectRatio: "16:9",
    type: "file",
    videoUrl: "/assets/videos/tiri-brand-film.mp4",
    thumbnail: "/assets/covers/hero-pill.jpg",
    description:
      "AI-assisted promotional concept blending fast visual hooks, clean typography and brand-consistent product storytelling.",
    featured: false,
    tags: ["Fanbe", "AI Promo", "Creative"],
  },
];

export const featuredVideo = videos.find((v) => v.featured) || videos[0] || null;
