// Central project data. All coverImage paths map to local files in
// /public/assets/covers/ with automatic safe fallback in CoverArt.

export const projectCategories = [
  "All Work",
  "AI & Data Science",
  "Website Development",
  "Video & Reels",
  "Digital Marketing",
  "SEO & Content",
];

export const projects = [
  {
    id: "pr-luna16",
    slug: "luna16-lung-nodule-pipeline",
    title: "LUNA16 AI Medical Pipeline",
    category: "AI & Data Science",
    featured: true,
    latest: true,
    subtitle: "Lung Nodule Segmentation & Classification — Full-Stack & Computer Vision",
    description:
      "End-to-end CT scan lung nodule segmentation and malignancy classification pipeline using ResNet-UNet and SwinUNETR architectures in PyTorch and TensorFlow.",
    objective:
      "Automate candidate lung nodule localization and binary classification from LUNA16 thoracic CT volumes to assist diagnostic research workflows.",
    strategy:
      "Combine strong 2D/3D encoder-decoder backbones (ResNet-UNet for fast baseline slices, SwinUNETR for long-range volumetric context) with strict train/validation patient-level splits and Dice/BCE hybrid loss.",
    execution:
      "Preprocessed DICOM/MHD volumes into Hounsfield-unit normalized patches, trained segmentation and classification heads in PyTorch/TensorFlow, evaluated overlap/ROC curves, and designed a clean clinical viewer concept.",
    deliverables: [
      "CT Hounsfield preprocessing & patch extraction pipeline",
      "ResNet-UNet segmentation baseline",
      "SwinUNETR transformer-based volumetric architecture",
      "Classification evaluation notebook & diagnostic metrics",
    ],
    tools: ["PyTorch", "TensorFlow", "ResNet-UNet", "SwinUNETR", "OpenCV", "Python"],
    platforms: ["Research Pipeline", "Web Demo UI"],
    coverImage: "/assets/covers/luna16.jpg",
    publishedDate: "2026",
    tags: ["Computer Vision", "Medical AI", "PyTorch"],
    badge: "Full-Stack & ML",
    metricNote: "Academic/research benchmark on LUNA16 dataset (no clinical deployment claimed).",
  },
  {
    id: "pr-tiri-brand-film",
    slug: "tiri-systems-brand-film",
    title: "Tiri Brand Film & AI Promos",
    category: "Video & Reels",
    featured: true,
    subtitle: "Tiri Innovative, Makphalt & Fanbe — Commercial Reels & Directing",
    description:
      "Short commercial brand film and promotional AI reels produced for Tiri Innovative / TIRI Systems, plus creative reel work spanning Makphalt and Fanbe campaigns.",
    objective:
      "Present industrial and consumer brands through concise, high-retention videos tailored for Instagram Reels, LinkedIn and hero website embeds.",
    strategy:
      "Lead with a tight 3-second visual hook, keep product identity authentic and unmodified, and pace edits with sound-optional captions so reels perform muted in feeds.",
    execution:
      "Directed visual storyboards, assembled commercial footage and AI-assisted promo sequences, colour-graded for crisp mobile clarity, and exported 16:9 and 9:16 deliverables.",
    deliverables: [
      "Finished 16:9 Tiri Systems brand film",
      "Short-form promo concepts for Makphalt & Fanbe",
      "Social-ready pacing & caption structure",
      "On-brand edit preserving product identity",
    ],
    tools: ["Video Editing", "Creative Direction", "AI Video Workflows", "Motion Graphics"],
    platforms: ["Instagram", "LinkedIn", "Website"],
    coverImage: "/assets/covers/film-studio.jpg",
    videoUrl: "/assets/videos/tiri-brand-film.mp4",
    aspectRatio: "16:9",
    publishedDate: "2026",
    tags: ["Brand Film", "Commercial Reels", "AI Promos"],
    badge: "Video Production & Marketing",
  },
  {
    id: "pr-eurosat",
    slug: "eurosat-land-use-classification",
    title: "EuroSAT Land-Use Classification",
    category: "AI & Data Science",
    featured: true,
    subtitle: "Hybrid CNN + Cross-Attention Vision Transformer on Satellite Imagery",
    description:
      "Remote-sensing land-use and land-cover classification combining local convolutional texture extraction with global Cross-Attention ViT reasoning across 10 EuroSAT classes.",
    objective:
      "Improve multi-class satellite patch discrimination on visually similar classes (e.g. pastures vs. permanent crops, rivers vs. highways).",
    strategy:
      "Fuse CNN feature maps capturing fine spatial edges with a Cross-Attention Vision Transformer branch that models global scene context.",
    execution:
      "Built the data augmentation pipeline on Sentinel-2 RGB EuroSAT tiles, implemented the hybrid architecture in PyTorch, logged per-class precision/recall confusion matrices, and exported reproducible experiments.",
    deliverables: [
      "Sentinel-2 augmentation & stratified loader",
      "Hybrid CNN + Cross-Attention ViT model",
      "Ablation comparison vs. pure CNN baseline",
      "Confusion matrix & error-analysis report",
    ],
    tools: ["PyTorch", "Vision Transformer", "CNN", "NumPy", "Matplotlib"],
    platforms: ["Google Colab", "Jupyter Notebook"],
    coverImage: "/assets/covers/eurosat.jpg",
    publishedDate: "2026",
    tags: ["Deep Learning", "Remote Sensing", "ViT"],
    badge: "AI & Research",
    metricNote: "Research experiment evaluated on standard EuroSAT 10-class benchmark.",
  },
  {
    id: "pr-priya-makeup-studio",
    slug: "priya-makeup-studio-website",
    title: "Priya Makeup Studio — Bridal Website",
    category: "Website Development",
    featured: true,
    subtitle: "Multi-Page Next.js Bridal Studio Site, Local SEO & WhatsApp Booking",
    description:
      "Multi-page luxury bridal makeover and beauty studio website for Priya Makeup Studio (Mainpuri), built with Next.js App Router, Tailwind CSS, local JSON-LD SEO, a searchable service catalogue, bridal gallery lightbox, and WhatsApp booking flows.",
    objective:
      "Give Mainpuri's women-only bridal studio (led by Director Archana Srivastav) a refined web presence showcasing 96+ catalogued services while turning local bridal inquiries straight into WhatsApp and phone bookings.",
    strategy:
      "Pair an editorial warm-ivory and champagne-gold aesthetic with bilingual English/Devanagari branding, mobile-first quick actions (Call, WhatsApp, Directions), schema.org BeautySalon structured data, and zero-friction pre-filled WhatsApp CTAs.",
    execution:
      "Built 5 Next.js App Router routes (Home, Services, Gallery, About, Contact) with Tailwind CSS, query-param category routing, live service search with Economy/Premium tier toggles and collapsible groups, a keyboard-navigable lookbook lightbox, Google Maps embed with Plus Code copy, and a client-side appointment request builder routing to WhatsApp or email.",
    deliverables: [
      "5-route Next.js App Router site (Home, Services, Gallery, About, Contact)",
      "Searchable 96+ service catalogue with Economy/Premium filters & accordions",
      "9-look bridal gallery with keyboard-accessible lightbox & WhatsApp CTAs",
      "Appointment request builder, floating concierge widget & mobile quick bar",
      "Local SEO with schema.org BeautySalon JSON-LD, bilingual branding & Maps pin",
    ],
    tools: ["Next.js", "React", "Tailwind CSS", "Local SEO", "JSON-LD", "Vercel"],
    platforms: ["Website", "Mobile Web", "Vercel"],
    coverImage: "/assets/covers/priya-makeup-studio.jpg",
    liveUrl: "https://beautyparlour-lime.vercel.app/",
    publishedDate: "2026",
    tags: ["Next.js", "Tailwind CSS", "Local SEO"],
    badge: "Live Client Site",
    metricNote:
      "Live production deployment showcasing 96+ catalogued services, 9 bridal looks, and bilingual studio UX.",
  },
  {
    id: "pr-blog-platform",
    slug: "business-blog-content-platform",
    title: "React + Tailwind + Appwrite Blog",
    category: "Website Development",
    featured: true,
    subtitle: "Full-Stack Content & Publishing Platform with RBAC & SEO Structure",
    description:
      "Responsive blog and content management platform built with React, Tailwind CSS and Appwrite — featuring authentication, role-based access and SEO-friendly routing.",
    objective:
      "Give businesses a fast, self-serve publishing platform that ranks cleanly in search engines without heavyweight CMS bloat.",
    strategy:
      "Pair React + Tailwind CSS for instant client UX with Appwrite Auth, Databases and Storage, structuring every article around clean headings, slugs and semantic metadata.",
    execution:
      "Implemented full CRUD publishing workflows, protected author routes, rich media uploads, responsive reading typography and SEO meta structure.",
    deliverables: [
      "React + Tailwind CSS web application",
      "Appwrite auth, database & media storage",
      "CRUD editor with role-based permissions",
      "Mobile-first, SEO-friendly page hierarchy",
    ],
    tools: ["React.js", "Tailwind CSS", "Appwrite", "Node.js", "SEO"],
    platforms: ["Website", "Cloud"],
    coverImage: "/assets/covers/dev-workspace.jpg",
    publishedDate: "2025 – 2026",
    tags: ["Full-Stack", "React", "Appwrite"],
    badge: "Full-Stack Web",
  },
  {
    id: "pr-alexa-sentiment",
    slug: "alexa-review-sentiment-analysis",
    title: "Alexa Review Sentiment Analysis",
    category: "AI & Data Science",
    featured: false,
    subtitle: "NLP Classification Web App Powered by Flask & CatBoost",
    description:
      "End-to-end NLP sentiment classifier predicting positive/negative sentiment from Amazon Alexa customer reviews, served via a Flask web API with a CatBoost model.",
    objective:
      "Turn raw customer review text into fast, interpretable sentiment predictions usable by product and marketing teams.",
    strategy:
      "Clean and vectorize review text with TF-IDF/NLP preprocessing, benchmark linear and tree-based models, and wrap the best CatBoost pipeline in a lightweight Flask endpoint.",
    execution:
      "Performed EDA on rating distributions and review lengths, handled class imbalance, serialized the trained CatBoost model + vectorizer, and built a simple prediction interface in Flask.",
    deliverables: [
      "Text cleaning & feature extraction pipeline",
      "CatBoost sentiment classifier",
      "Flask REST endpoint & demo form",
      "EDA & evaluation notebook",
    ],
    tools: ["Python", "Flask", "CatBoost", "NLP", "Scikit-learn"],
    platforms: ["Web API", "Jupyter"],
    coverImage: "/assets/covers/analytics-workspace.jpg",
    publishedDate: "2025",
    tags: ["NLP", "Flask", "CatBoost"],
    badge: "Data Science & API",
  },
  {
    id: "pr-tiri-digital",
    slug: "tiri-systems-digital-marketing",
    title: "TIRI Systems — Website & Digital Growth",
    category: "Digital Marketing",
    featured: false,
    subtitle: "Integrated Web Optimisation, On-Page SEO & Social Media",
    description:
      "Ongoing website optimisation, SEO and social media work for TIRI Systems — combining frontend engineering and digital growth in one role.",
    objective:
      "Improve online visibility and audience engagement by aligning website structure with search and social campaigns.",
    strategy:
      "Treat the website and social channels as one funnel: keep technical/on-page SEO clean, then feed consistent brand-aligned content back to high-intent landing pages.",
    execution:
      "Maintain and optimise site performance, update meta titles/descriptions/content for target keywords, manage LinkedIn & Instagram creatives, and assist with Google Ads planning.",
    deliverables: [
      "On-page SEO & metadata optimisation",
      "LinkedIn & Instagram content system",
      "Marketing creatives & campaign copy",
      "Google Ads keyword research & reporting",
    ],
    tools: ["SEO", "Google Ads", "Analytics", "HTML/CSS/JS"],
    platforms: ["Website", "LinkedIn", "Instagram"],
    coverImage: "/assets/covers/analytics-workspace.jpg",
    publishedDate: "2026",
    tags: ["SEO", "Social Media", "Campaigns"],
    badge: "Digital Marketing",
  },
  {
    id: "pr-webninjaz-frontend",
    slug: "webninjaz-frontend-development",
    title: "Webninjaz — Responsive Frontend Internship",
    category: "Website Development",
    featured: false,
    subtitle: "Six-Month React.js Engineering Internship",
    description:
      "Production front-end development during my internship at Webninjaz Technology — building responsive, user-friendly interfaces in React.js within a collaborative team.",
    objective:
      "Deliver clean, reusable React interfaces and resolve front-end responsiveness bugs on live client websites.",
    strategy:
      "Build mobile-first reusable components with disciplined Git/GitHub pull requests and cross-browser testing.",
    execution:
      "Implemented responsive pages in React.js, HTML, CSS and JavaScript, fixed layout regressions, and collaborated closely with senior developers.",
    deliverables: [
      "Responsive React.js components & pages",
      "Feature delivery & bug resolution",
      "Git/GitHub collaborative workflow",
      "Mobile UX improvements",
    ],
    tools: ["React.js", "HTML", "CSS", "JavaScript", "Git", "GitHub"],
    platforms: ["Website", "Web Applications"],
    coverImage: "/assets/covers/dev-workspace.jpg",
    publishedDate: "2025 – 2026",
    tags: ["React.js", "Frontend", "Responsive"],
    badge: "Internship",
  },
  {
    id: "pr-seo-business-site",
    slug: "seo-optimized-business-website",
    title: "SEO-Optimised Business Website",
    category: "SEO & Content",
    featured: false,
    subtitle: "Search-First Responsive Site Architecture",
    description:
      "A responsive business website built and optimised for search visibility, clean URL structure and fast mobile navigation from the first commit.",
    objective:
      "Pair modern layout craft with strong on-page SEO fundamentals so every page is readable by both users and search crawlers.",
    strategy:
      "Design semantic headings, meta tags, clean URLs and fast layouts directly into the build rather than retrofitting SEO later.",
    execution:
      "Developed the responsive front end, implemented keyword-aligned page copy and meta descriptions, and tested usability across mobile breakpoints.",
    deliverables: [
      "Responsive business website",
      "On-page SEO & semantic hierarchy",
      "Mobile-optimised navigation",
    ],
    tools: ["HTML", "CSS", "JavaScript", "SEO"],
    platforms: ["Website"],
    coverImage: "/assets/covers/hero-pill.jpg",
    publishedDate: "2025 – 2026",
    tags: ["SEO", "Web Dev", "UX"],
    badge: "SEO & Web",
  },
];

export const getProjectBySlug = (slug) => projects.find((p) => p.slug === slug);
export const featuredProjects = projects.filter((p) => p.featured);
