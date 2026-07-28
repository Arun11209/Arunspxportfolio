// `featured: true` projects are the three verified, resume-backed builds.
// The remainder are realistic showcase projects rounding out the
// category breadth (filterable by `category`), using Unsplash imagery
// as placeholders per the brief until real screenshots are supplied.

export const projectCategories = ["All", "Full Stack", "AI / ML", "Data Analytics", "Frontend"];

export const projects = [
  {
    id: "p1",
    slug: "sentiment-analysis-app",
    title: "Sentiment Analysis Web Application",
    category: "AI / ML",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1400&auto=format&fit=crop",
    description:
      "An NLP tool that classifies the emotional tone of free-text input in real time, with a Flask inference API and a Chart.js dashboard for visualizing sentiment distribution.",
    longDescription:
      "Built to make sentiment scoring approachable for non-technical reviewers. The Flask backend exposes a REST endpoint that runs text through a custom preprocessing pipeline — tokenization, stop-word removal, and normalization — before scoring it with NLTK-driven and custom-trained classifiers. The React-free vanilla JS front end keeps the interaction snappy: type or paste text, get an instant polarity score and a live-updating chart.",
    tech: ["Python", "Flask", "NLTK", "JavaScript", "Chart.js", "HTML", "CSS"],
    features: [
      "RESTful inference API built with Flask",
      "Custom NLP preprocessing pipeline (tokenize, clean, normalize)",
      "Real-time sentiment visualization with Chart.js",
      "Responsive, dependency-light vanilla JS front end",
    ],
    links: { live: "#", github: "https://github.com/Arun11209", caseStudy: true },
    year: "2024",
  },
  {
    id: "p2",
    slug: "blog-cms-appwrite",
    title: "Blog CMS",
    category: "Full Stack",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=1400&auto=format&fit=crop",
    description:
      "A full-featured blogging platform with authentication, role-based access, and real-time content sync, built on React, TailwindCSS and Appwrite.",
    longDescription:
      "A content platform designed to feel instant. Appwrite handles auth, the document database, and file storage, while its real-time APIs push content updates to every open client without a manual refresh. Editors get full CRUD over posts with role-gated publishing, and the whole thing was tuned for mobile responsiveness and search visibility from the first commit.",
    tech: ["React.js", "TailwindCSS", "Appwrite", "JavaScript"],
    features: [
      "Email/password sign-up & login via Appwrite Auth",
      "Full blog CRUD with role-based access control",
      "Real-time content sync across open sessions",
      "SEO-conscious, mobile-first responsive layout",
    ],
    links: { live: "#", github: "https://github.com/Arun11209", caseStudy: true },
    year: "2024",
  },
  {
    id: "p3",
    slug: "cross-attention-model",
    title: "Cross-Attention Deep Learning Model",
    category: "AI / ML",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1400&auto=format&fit=crop",
    description:
      "A custom Cross-Attention layer implemented in TensorFlow/Keras for context-aware feature learning, built from Query–Key–Value projections up.",
    longDescription:
      "A from-scratch implementation of a Transformer-style cross-attention block. The layer builds and optimizes Query–Key–Value projections with dropout for efficient, numerically stable attention computation, and resolves the trickier parts of custom Keras layers — serialization, config round-tripping, and reproducible training — so the model saves, loads and deploys cleanly.",
    tech: ["Python", "TensorFlow", "Keras", "Transformers"],
    features: [
      "Custom Cross-Attention layer with QKV projections",
      "Dropout-regularized attention for stability",
      "Solved custom-layer serialization & compatibility issues",
      "Reproducible training and deployment pipeline",
    ],
    links: { live: "#", github: "https://github.com/Arun11209", caseStudy: true },
    year: "2025",
  },
  {
    id: "p4",
    slug: "glow-makeup-studio",
    title: "Glow Makeup Studio — Booking Website",
    category: "Frontend",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=1400&auto=format&fit=crop",
    description:
      "A soft, editorial booking site for a makeup studio — service menus, a portfolio gallery, and an appointment enquiry flow, design-led by anjalimakeupstudio.netlify.app.",
    longDescription:
      "A design-inspired rebuild exploring warm, editorial layouts outside my usual dark-UI comfort zone: large portrait imagery, a soft blush palette, and a service menu that reads like a lookbook. The enquiry form collects preferred service, date and contact details, ready to wire into any booking backend.",
    tech: ["React.js", "TailwindCSS", "Framer Motion"],
    features: [
      "Editorial hero with large portrait photography",
      "Filterable service & pricing menu",
      "Instagram-style portfolio gallery with lightbox",
      "Appointment enquiry form with validation",
    ],
    links: { live: "https://anjalimakeupstudio.netlify.app/", github: "#", caseStudy: false },
    year: "2024",
  },
  {
    id: "p5",
    slug: "ai-chat-application",
    title: "AI Chat Application",
    category: "AI / ML",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?q=80&w=1400&auto=format&fit=crop",
    description:
      "A streaming AI chat interface with conversation history, markdown rendering and prompt templates for common tasks.",
    longDescription:
      "A chat UI built around a token-streaming response pattern, with persisted conversation threads, markdown + code-block rendering, and a small library of reusable prompt templates for summarizing, rewriting and explaining text.",
    tech: ["React.js", "Node.js", "Express.js", "TailwindCSS"],
    features: [
      "Streaming responses with a typing indicator",
      "Threaded conversation history",
      "Markdown & syntax-highlighted code rendering",
      "Reusable prompt template library",
    ],
    links: { live: "#", github: "#", caseStudy: false },
    year: "2024",
  },
  {
    id: "p6",
    slug: "ecommerce-website",
    title: "E-Commerce Website",
    category: "Full Stack",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=1400&auto=format&fit=crop",
    description:
      "A storefront with product filtering, a persistent cart, and a mock multi-step checkout, built for performance on low-end mobile.",
    longDescription:
      "Focused on the fundamentals that make storefronts feel fast: memoized filtering, optimistic cart updates, and a lightweight multi-step checkout flow with client-side validation at every step.",
    tech: ["React.js", "Node.js", "MongoDB", "TailwindCSS"],
    features: [
      "Category, price & rating filtering",
      "Persistent cart with optimistic updates",
      "Multi-step checkout with validation",
      "Responsive product grid with lazy-loaded images",
    ],
    links: { live: "#", github: "#", caseStudy: false },
    year: "2023",
  },
  {
    id: "p7",
    slug: "hospital-management-system",
    title: "Hospital Management System",
    category: "Full Stack",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1400&auto=format&fit=crop",
    description:
      "An admin dashboard for managing patient records, appointment scheduling, and department-wise bed availability.",
    longDescription:
      "A back-office system prioritizing clarity for busy front-desk staff: a calendar-driven appointment scheduler, a searchable patient registry, and a live bed-availability board segmented by department.",
    tech: ["React.js", "Express.js", "MongoDB", "Node.js"],
    features: [
      "Patient registry with fast search & filters",
      "Appointment scheduling with conflict checks",
      "Department-wise bed availability board",
      "Role-based staff/admin views",
    ],
    links: { live: "#", github: "#", caseStudy: false },
    year: "2023",
  },
  {
    id: "p8",
    slug: "weather-dashboard",
    title: "Weather Dashboard",
    category: "Frontend",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=1400&auto=format&fit=crop",
    description:
      "A geolocation-aware weather dashboard with animated conditions, a 7-day forecast, and saved-city comparisons.",
    longDescription:
      "Pulls live conditions for the user's geolocation on load, with animated weather glyphs that shift with time-of-day, plus a 7-day outlook and the ability to pin and compare multiple saved cities side by side.",
    tech: ["React.js", "TailwindCSS", "Chart.js"],
    features: [
      "Geolocation-based current conditions",
      "Animated, time-of-day aware weather icons",
      "7-day forecast with temperature trend chart",
      "Saved-city comparison view",
    ],
    links: { live: "#", github: "#", caseStudy: false },
    year: "2023",
  },
  {
    id: "p9",
    slug: "data-analytics-dashboard",
    title: "Data Analytics Dashboard",
    category: "Data Analytics",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1400&auto=format&fit=crop",
    description:
      "A Power BI + React hybrid dashboard turning raw sales exports into cohort, funnel and revenue-trend visuals.",
    longDescription:
      "Combines a Power BI-modeled semantic layer with an embedded React reporting shell, giving stakeholders drill-down cohort and funnel views alongside a plain-English narrative summary generated from the same dataset.",
    tech: ["Power BI", "Python", "SQL", "React.js"],
    features: [
      "Cohort retention & funnel visualizations",
      "Revenue trend breakdown by segment",
      "Drill-down filtering synced across charts",
      "Exportable summary reports",
    ],
    links: { live: "#", github: "#", caseStudy: false },
    year: "2024",
  },
  {
    id: "p10",
    slug: "student-management-system",
    title: "Student Management System",
    category: "Full Stack",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1400&auto=format&fit=crop",
    description:
      "A campus-facing app for attendance, grade tracking and timetable management across departments.",
    longDescription:
      "Built around three core workflows: marking attendance in bulk, entering and computing grade summaries, and publishing timetables that students and faculty can filter by department or section.",
    tech: ["React.js", "Spring Boot", "MySQL"],
    features: [
      "Bulk attendance marking with quick-search roster",
      "Automated grade summary computation",
      "Department & section-filterable timetables",
      "Exportable transcripts",
    ],
    links: { live: "#", github: "#", caseStudy: false },
    year: "2023",
  },
  {
    id: "p11",
    slug: "food-delivery-website",
    title: "Food Delivery Website",
    category: "Full Stack",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1400&auto=format&fit=crop",
    description:
      "A restaurant-discovery and ordering flow with live cart totals, address selection and mock order tracking.",
    longDescription:
      "Covers the full ordering loop — browse restaurants, build an order with live totals and add-ons, confirm a delivery address, and follow a simulated order-status tracker through to 'delivered'.",
    tech: ["React.js", "Node.js", "MongoDB", "TailwindCSS"],
    features: [
      "Restaurant & menu browsing with search",
      "Live cart totals with add-ons and offers",
      "Address selection with map preview",
      "Simulated real-time order tracking",
    ],
    links: { live: "#", github: "#", caseStudy: false },
    year: "2023",
  },
];
