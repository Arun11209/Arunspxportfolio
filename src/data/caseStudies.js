// Case studies — editorial, strategy-led write-ups with real local covers.

export const caseStudies = [
  {
    id: "cs-luna16",
    slug: "luna16-medical-imaging-pipeline",
    title: "LUNA16 — Lung Nodule Segmentation & Classification",
    client: "Academic Research Project · GLA University",
    year: "2026",
    category: "AI & Computer Vision",
    coverImage: "/assets/covers/luna16.jpg",
    summary:
      "Architecting a medical CT imaging workflow comparing ResNet-UNet and SwinUNETR for lung nodule segmentation and malignancy classification.",
    overview:
      "Thoracic CT scans contain tiny nodules surrounded by complex lung tissue and vessels. This project builds a reproducible deep-learning pipeline on the public LUNA16 dataset to separate candidate nodules cleanly and classify risk patterns.",
    context:
      "As part of my BCA (Data Science) work, I wanted to go beyond tabular ML into full medical imaging preprocessing, volumetric patch handling and transformer-based segmentation.",
    challenge:
      "Severe class imbalance between nodule voxels and background air/tissue, high memory cost of 3D CT volumes, and keeping patient-level splits leakage-free.",
    objective:
      "Build a modular training and evaluation workflow comparing convolutional (ResNet-UNet) and hybrid transformer (SwinUNETR) encoders under consistent splits.",
    audience:
      "ML researchers, faculty reviewers and healthcare-AI engineering teams evaluating end-to-end computer vision discipline.",
    strategy: [
      "Normalize CT Hounsfield Units and crop balanced positive/negative lung patches.",
      "Establish a fast, verifiable ResNet-UNet baseline before scaling to SwinUNETR.",
      "Pair Dice + Binary Cross-Entropy loss to counter severe pixel imbalance.",
      "Document assumptions transparently — benchmark/research scope only, not clinical diagnosis.",
    ],
    execution: [
      "Prepared DICOM/MHD scan parsing and coordinate annotation alignment in Python.",
      "Implemented ResNet-UNet and SwinUNETR pipelines using PyTorch and TensorFlow utilities.",
      "Tracked training loss, Dice overlap and classification curves across epochs.",
      "Designed a crisp dark-mode diagnostic presentation concept for portfolio walkthroughs.",
    ],
    deliverables: [
      "Preprocessing & patch-generation scripts",
      "ResNet-UNet & SwinUNETR model architectures",
      "Evaluation & visualization notebooks",
      "Portfolio case-study documentation",
    ],
    tools: ["PyTorch", "TensorFlow", "ResNet-UNet", "SwinUNETR", "Python", "OpenCV"],
    platforms: ["Google Colab", "Jupyter", "Research Demo"],
    learnings: [
      "Data preprocessing quality and patient-level splitting matter more than chasing deeper backbones.",
      "Hybrid Dice/BCE losses stabilize tiny-target segmentation dramatically better than BCE alone.",
    ],
    relatedProjects: ["luna16-lung-nodule-pipeline", "eurosat-land-use-classification"],
  },
  {
    id: "cs-eurosat",
    slug: "eurosat-hybrid-cnn-vit",
    title: "EuroSAT — Hybrid CNN + Cross-Attention ViT",
    client: "Remote Sensing Research",
    year: "2026",
    category: "Deep Learning",
    coverImage: "/assets/covers/eurosat.jpg",
    summary:
      "Combining local convolutional edge detectors with global Cross-Attention Vision Transformers to classify Sentinel-2 land-use imagery.",
    overview:
      "Satellite land-use patches often share similar colour palettes — distinguishing annual crops from pastures or highways from rivers requires both fine edge textures and global context.",
    context:
      "EuroSAT provides 10 Sentinel-2 land-use classes. Pure CNNs excel at local texture while Vision Transformers excel at global relationships across the tile.",
    challenge:
      "Fuse convolutional and transformer representations cleanly without overfitting on medium-resolution RGB satellite tiles.",
    objective:
      "Design a Hybrid CNN + Cross-Attention ViT architecture and evaluate per-class confusion patterns against a standalone CNN baseline.",
    audience:
      "Computer vision practitioners and geospatial ML teams.",
    strategy: [
      "Extract multi-scale spatial features with a lightweight CNN stem.",
      "Use Cross-Attention blocks so patch tokens query global structural context.",
      "Apply rotation/flip augmentations reflecting satellite orientation invariance.",
    ],
    execution: [
      "Built stratified train/val/test dataloaders over EuroSAT's 10 classes.",
      "Implemented the hybrid architecture in PyTorch with mixed-precision training.",
      "Generated normalized confusion matrices to inspect hard class pairs.",
    ],
    deliverables: [
      "EuroSAT augmentation & loader module",
      "Hybrid CNN + Cross-Attention ViT code",
      "Baseline vs. hybrid evaluation report",
    ],
    tools: ["PyTorch", "Vision Transformer", "CNN", "NumPy", "Matplotlib"],
    platforms: ["Google Colab", "Jupyter Notebook"],
    learnings: [
      "Domain-specific augmentations (90° rotations, flips) yield free generalization on nadir imagery.",
      "Cross-attention bridges local texture and global geometry more efficiently than heavy plain ViTs.",
    ],
    relatedProjects: ["eurosat-land-use-classification", "alexa-review-sentiment-analysis"],
  },
  {
    id: "cs-tiri",
    slug: "tiri-systems-digital-brand",
    title: "Tiri Innovative — Brand Film, Web & Digital Growth",
    client: "TIRI Systems / Tiri Innovative",
    year: "2026 – Present",
    category: "Brand & Video",
    coverImage: "/assets/covers/film-studio.jpg",
    summary:
      "Running website optimisation, SEO, social media and commercial brand films together in one integrated growth-and-development role.",
    overview:
      "At TIRI Systems I sit across both sides of the digital presence — the website itself, the SEO/social campaigns driving traffic to it, and the brand video assets that make people stop scrolling.",
    context:
      "A growing brand needing cohesive execution across web performance, search discoverability and visual storytelling — without agency hand-off friction.",
    challenge:
      "Keep a live website optimised while simultaneously shipping regular social content and high-impact commercial reels.",
    objective:
      "Build consistent brand authority, cleaner search visibility and engaging commercial video content across LinkedIn, Instagram and web.",
    audience:
      "Prospective customers, partners and business buyers discovering Tiri through search and social video.",
    strategy: [
      "Treat the website, SEO and social video as one unified funnel.",
      "Build on-page SEO directly into site markup, titles, descriptions and content.",
      "Keep brand film & AI promo edits tight, authentic and readable with sound off.",
      "Support paid campaigns with intent-driven keyword research.",
    ],
    execution: [
      "Maintained and optimised website pages in HTML, CSS, JavaScript and modern web tooling.",
      "Executed on-page SEO and metadata upgrades across key landing pages.",
      "Produced the Tiri Systems 16:9 brand film plus promo concepts aligned with commercial reel work (including Makphalt & Fanbe styles).",
      "Managed social content, captions and analytics reporting.",
    ],
    deliverables: [
      "Optimised, maintained website",
      "Tiri Systems 16:9 brand film",
      "On-page SEO & social content calendar",
      "Google Ads keyword research & monitoring",
    ],
    tools: ["HTML / CSS / JS", "SEO", "Google Ads", "Video Editing", "Analytics"],
    platforms: ["Website", "LinkedIn", "Instagram"],
    learnings: [
      "Owning both code and creative eliminates hand-off friction and keeps brand messaging razor consistent.",
      "Sound-optional pacing and crisp hooks significantly improve feed retention.",
    ],
    relatedProjects: ["tiri-systems-brand-film", "tiri-systems-digital-marketing"],
  },
  {
    id: "cs-webninjaz",
    slug: "webninjaz-frontend-internship",
    title: "Webninjaz Technology — Frontend Development Internship",
    client: "Webninjaz Technology Pvt. Ltd.",
    year: "Sep 2025 – Feb 2026",
    category: "Full-Stack & Web",
    coverImage: "/assets/covers/dev-workspace.jpg",
    summary:
      "Six months building responsive React.js front-end interfaces inside a production engineering team.",
    overview:
      "My internship at Webninjaz Technology sharpened how I ship front-end work in a team environment — modular components, Git workflows, responsive QA and real client deadlines.",
    context:
      "A web development agency delivering custom websites and apps where responsiveness, speed and clean markup define client quality.",
    challenge:
      "Transition from solo builds to contributing reliable, reviewable features inside shared production repositories.",
    objective:
      "Implement responsive interfaces cleanly, fix UI issues quickly and collaborate smoothly through Git/GitHub.",
    audience:
      "End users across desktop and mobile devices.",
    strategy: [
      "Design mobile-first layouts and reusable React components.",
      "Keep PRs focused, readable and easy for reviewers to verify.",
      "Test breakpoints and interactive states before merging.",
    ],
    execution: [
      "Built responsive front-end features using React.js, HTML, CSS and JavaScript.",
      "Collaborated with team developers to debug layout and state issues.",
      "Managed version control and branching through Git and GitHub.",
    ],
    deliverables: [
      "Responsive React.js components & pages",
      "Bug fixes & usability enhancements",
      "Clean Git/GitHub commit history",
    ],
    tools: ["React.js", "HTML", "CSS", "JavaScript", "Git", "GitHub"],
    platforms: ["Website", "Web Applications"],
    learnings: [
      "Engineering discipline makes marketing optimisation faster — you already know how the DOM and bundle behave.",
    ],
    relatedProjects: ["webninjaz-frontend-development", "business-blog-content-platform"],
  },
  {
    id: "cs-alexa",
    slug: "alexa-review-sentiment-case-study",
    title: "Alexa Review Sentiment Analysis — Flask & CatBoost",
    client: "Data Science & NLP Project",
    year: "2025",
    category: "NLP & Backend",
    coverImage: "/assets/covers/analytics-workspace.jpg",
    summary:
      "Packaging a CatBoost sentiment classifier behind a lightweight Flask web service for instant customer-feedback analysis.",
    overview:
      "Customer review streams contain rich signal for product and marketing teams, but reading thousands of entries manually doesn't scale.",
    context:
      "A practical NLP build connecting preprocessing, gradient-boosted classification and web API serving.",
    challenge:
      "Handle noisy short reviews, slang and skewed star-rating distributions cleanly.",
    objective:
      "Train an accurate, fast sentiment model and expose it through a simple Flask endpoint.",
    audience:
      "Product managers, analysts and marketers auditing customer sentiment.",
    strategy: [
      "Perform thorough EDA on rating skew and review lengths.",
      "Clean text consistently between training and inference.",
      "Compare baseline classifiers with CatBoost for strong tabular/TF-IDF performance.",
    ],
    execution: [
      "Cleaned and vectorized Alexa reviews in Python.",
      "Trained and serialized the CatBoost model pipeline.",
      "Built a Flask web interface accepting live text input and returning sentiment labels.",
    ],
    deliverables: [
      "NLP preprocessing pipeline",
      "Serialized CatBoost classifier",
      "Flask web API & UI",
    ],
    tools: ["Python", "Flask", "CatBoost", "Scikit-learn", "NLP"],
    platforms: ["Web API", "Jupyter"],
    learnings: [
      "Consistent preprocessing between notebook training and Flask inference prevents silent prediction drift.",
    ],
    relatedProjects: ["alexa-review-sentiment-analysis", "seo-optimized-business-website"],
  },
];

export const getCaseStudyBySlug = (slug) => caseStudies.find((c) => c.slug === slug);
