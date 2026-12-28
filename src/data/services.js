// Services band (3-column light showcase) & deep-navy accordion pillars.
// Mapped to real local cover photos stored in /public/assets/covers/.

export const services = [
  {
    id: "srv-fullstack",
    title: "Web & Full-Stack Development",
    description:
      "React · Node.js · Express · Tailored UX · MySQL, MongoDB & PostgreSQL · High Performance",
    coverImage: "/assets/covers/dev-workspace.jpg",
    fallbackLabel: "Full-Stack Dev",
    to: "/work?cat=Website+Development",
    tag: "Engineering",
  },
  {
    id: "srv-ai-ml",
    title: "AI & Machine Learning",
    description:
      "Computer Vision · LUNA16 · EuroSAT · NLP Sentiment · Automated Data Workflows",
    coverImage: "/assets/covers/luna16.jpg",
    fallbackLabel: "AI & ML",
    to: "/work?cat=AI+%26+Data+Science",
    tag: "Data Science",
  },
  {
    id: "srv-marketing",
    title: "Digital Marketing & Video",
    description:
      "Cinematic Campaigns · Tiri / Makphalt / Fanbe Reels · SEO · Social Growth · Lead Gen",
    coverImage: "/assets/covers/film-studio.jpg",
    fallbackLabel: "Video & Marketing",
    to: "/work?cat=Video+%26+Reels",
    tag: "Growth & Film",
  },
];

export const accordionPillars = [
  {
    id: "pillar-analytics",
    index: "01",
    title: "Advanced Analytics",
    eyebrow: "AI, Computer Vision & NLP",
    summary:
      "Turning complex medical scans, satellite imagery and customer reviews into measurable ML pipelines and clear product insights.",
    highlights: [
      "LUNA16 3D/2D lung nodule segmentation & classification with ResNet-UNet & SwinUNETR (PyTorch/TensorFlow).",
      "EuroSAT land-use classification combining Hybrid CNN spatial features with Cross-Attention ViT.",
      "Alexa review sentiment analysis API built with Flask and CatBoost gradient boosting.",
      "Campaign reporting, keyword intent analysis and Power BI / SQL analytics dashboards.",
    ],
    tools: ["PyTorch", "TensorFlow", "Scikit-learn", "CatBoost", "Flask", "SQL", "Power BI"],
    image: "/assets/covers/eurosat.jpg",
    imageCaption: "EuroSAT Orbital Classification & LUNA16 Diagnostics",
    metricLabel: "Featured Stack",
    metricValue: "ResNet-UNet · ViT · CatBoost",
  },
  {
    id: "pillar-fullstack",
    index: "02",
    title: "Full-Stack Development",
    eyebrow: "Modern Web Architecture",
    summary:
      "End-to-end web applications engineered for speed, SEO visibility, responsive polish and clean database modeling.",
    highlights: [
      "Frontend engineering with React.js, Tailwind CSS, Framer Motion, Three.js and Vite.",
      "Backend APIs and services powered by Node.js, Express.js, Appwrite and Flask.",
      "Relational & document databases spanning MySQL, PostgreSQL and MongoDB.",
      "Production internship experience at Webninjaz Technology shipping responsive client interfaces via Git/GitHub.",
    ],
    tools: ["React.js", "Node.js", "Express.js", "Tailwind CSS", "MySQL", "MongoDB", "PostgreSQL"],
    image: "/assets/covers/dev-workspace.jpg",
    imageCaption: "Full-Stack Engineering & Component Systems",
    metricLabel: "Core Stack",
    metricValue: "React · Node · SQL / NoSQL",
  },
  {
    id: "pillar-marketing",
    index: "03",
    title: "Digital Marketing & Video",
    eyebrow: "Strategy, SEO & Commercial Reels",
    summary:
      "Pairing hands-on web execution with search strategy, social storytelling and cinematic commercial video production.",
    highlights: [
      "Commercial reels, brand films and AI promos crafted for Tiri Innovative, Makphalt and Fanbe.",
      "On-page SEO baked into site architecture: metadata, headings, schema, URLs and speed.",
      "Social media content systems across Instagram, LinkedIn and Facebook tied to business goals.",
      "Google Ads / PPC keyword research, landing-page alignment and conversion tracking.",
    ],
    tools: ["SEO", "Google Ads", "Social Strategy", "Video Editing", "AI Video", "Brand Films"],
    image: "/assets/covers/film-studio.jpg",
    imageCaption: "Commercial Reels & Brand Production",
    metricLabel: "Campaign Work",
    metricValue: "Tiri · Makphalt · Fanbe",
  },
];
