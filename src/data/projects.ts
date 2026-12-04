export type FilterCategory =
  | "All"
  | "Education"
  | "Services"
  | "Healthcare"
  | "E-commerce"
  | "Corporate";

export const FILTER_TABS: FilterCategory[] = [
  "All",
  "Education",
  "Services",
  "Healthcare",
  "E-commerce",
  "Corporate",
];

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  client: string;
  industry: string;
  filterCategory: Exclude<FilterCategory, "All">;
  isLiveProject: boolean;
  liveUrl?: string;
  featureChips?: string[];
  result?: string;
  bentoSpan: string;
  deviceType: "laptop" | "phone" | "hybrid";
  domain: string;
  gradientFrom: string;
  gradientVia: string;
  gradientTo: string;
  accentColor: string;
  desktopScreenshot?: string;
  mobileScreenshot?: string;
  summary: string;
  challenge: string;
  solution: string;
  techUsed: string[];
  results?: { label: string; value: string }[];
  gallery: {
    title: string;
    caption: string;
    gradient: string;
    imageSrc?: string;
  }[];
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "fluentpath",
    title: "FluentPath: German Language Learning Platform",
    client: "FluentPath",
    industry: "Education / E-learning",
    filterCategory: "Education",
    isLiveProject: true,
    liveUrl: "https://www.fluentpath.online/",
    featureChips: [
      "Responsive Design",
      "Learning Platform",
      "Fast Performance",
    ],
    bentoSpan: "lg:col-span-6",
    deviceType: "laptop",
    domain: "www.fluentpath.online",
    gradientFrom: "#1E1B4B",
    gradientVia: "#312E81",
    gradientTo: "#0891B2",
    accentColor: "#22D3EE",
    desktopScreenshot: "/projects/fluentpath-desktop.png",
    mobileScreenshot: "/projects/fluentpath-mobile.png",
    summary:
      "A modern online platform where learners study German, with structured lessons and a clean, motivating learning experience.",
    challenge:
      "German language learners often struggle with cluttered, overwhelming course portals that make it hard to stay consistent across desktop and mobile devices.",
    solution:
      "We designed and built a clean, distraction-free learning platform with structured lesson flows, clear navigation, and fast page loads on every screen size.",
    techUsed: ["Next.js", "React", "Tailwind CSS", "Responsive UI"],
    gallery: [
      {
        title: "Desktop Learning Experience",
        caption: "Clean, structured homepage and lesson entry on desktop.",
        gradient: "from-violet-900/70 via-indigo-950 to-cyan-900/50",
        imageSrc: "/projects/fluentpath-desktop.png",
      },
      {
        title: "Mobile Learning View",
        caption: "Responsive mobile layout built for studying on the go.",
        gradient: "from-cyan-900/60 via-slate-950 to-blue-900/60",
        imageSrc: "/projects/fluentpath-mobile.png",
      },
    ],
  },
  {
    slug: "domestic-comfort",
    title: "Domestic Comfort: Domestic Staff Hiring Platform",
    client: "Domestic Comfort",
    industry: "Services / Hiring Platform",
    filterCategory: "Services",
    isLiveProject: true,
    liveUrl: "https://domesticcomfort.online/",
    featureChips: [
      "Responsive Design",
      "Hiring Platform",
      "Easy Enquiry Flow",
    ],
    bentoSpan: "lg:col-span-6",
    deviceType: "laptop",
    domain: "domesticcomfort.online",
    gradientFrom: "#0F172A",
    gradientVia: "#164E63",
    gradientTo: "#0EA5E9",
    accentColor: "#34D399",
    desktopScreenshot: "/projects/domesticcomfort-desktop.png",
    mobileScreenshot: "/projects/domesticcomfort-mobile.png",
    summary:
      "A trusted platform where families can hire domestic staff easily, with a simple, reassuring and conversion-focused interface.",
    challenge:
      "Families looking for reliable domestic staff need immediate trust, clear service categories, and a straightforward way to submit an enquiry without friction.",
    solution:
      "We crafted a reassuring, conversion-focused hiring platform with clear service presentation, mobile-first accessibility, and an easy enquiry flow.",
    techUsed: ["Next.js", "React", "Tailwind CSS", "Conversion UX"],
    gallery: [
      {
        title: "Desktop Hiring Portal",
        caption: "Trust-first hero and clear service overview on desktop.",
        gradient: "from-cyan-900/70 via-slate-950 to-teal-900/50",
        imageSrc: "/projects/domesticcomfort-desktop.png",
      },
      {
        title: "Mobile Enquiry Experience",
        caption: "Simple, fast mobile interface for families on any device.",
        gradient: "from-sky-900/60 via-slate-950 to-indigo-900/50",
        imageSrc: "/projects/domesticcomfort-mobile.png",
      },
    ],
  },
  {
    slug: "horizon-hospital",
    title: "Horizon Multi-Specialty Hospital",
    client: "Horizon Medical Complex",
    industry: "Multi-Specialty Hospital",
    filterCategory: "Healthcare",
    isLiveProject: false,
    result: "3.1x faster patient triage",
    bentoSpan: "lg:col-span-5",
    deviceType: "laptop",
    domain: "horizon-hospital.pk",
    gradientFrom: "#172554",
    gradientVia: "#1E3A8A",
    gradientTo: "#06B6D4",
    accentColor: "#60A5FA",
    summary:
      "Enterprise hospital portal uniting 18+ departments, 24/7 emergency access, and online lab diagnostics.",
    challenge:
      "A sprawling legacy site made it nearly impossible for families in emergencies to find departments, lab report downloads, or on-call consultants.",
    solution:
      "We architected a high-contrast, accessible healthcare hub with instant department search, a 24/7 emergency sticky bar, and secure lab report lookup.",
    techUsed: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "REST API"],
    results: [
      { label: "Patient Triage Speed", value: "3.1x" },
      { label: "Online Lab Downloads", value: "14K/mo" },
      { label: "Accessibility Score", value: "98/100" },
    ],
    gallery: [
      {
        title: "Department & Consultant Directory",
        caption: "Instant search across 18+ medical and surgical units.",
        gradient: "from-blue-900/70 via-slate-950 to-cyan-900/50",
      },
      {
        title: "Online Lab Report Portal",
        caption: "Zero-friction diagnostic report lookup on mobile and desktop.",
        gradient: "from-indigo-900/70 via-slate-950 to-sky-900/50",
      },
    ],
  },
  {
    slug: "saffron-house",
    title: "Saffron House — Fine Dining & Ordering",
    client: "Saffron Hospitality Group",
    industry: "Restaurant",
    filterCategory: "E-commerce",
    isLiveProject: false,
    result: "+160% table & delivery orders",
    bentoSpan: "lg:col-span-7",
    deviceType: "hybrid",
    domain: "saffron-house.pk",
    gradientFrom: "#2E1065",
    gradientVia: "#4C1D95",
    gradientTo: "#F59E0B",
    accentColor: "#FBBF24",
    summary:
      "Sensory restaurant flagship combining interactive tasting menus, table reservations, and commission-free ordering.",
    challenge:
      "Saffron House was losing 25% of delivery margins to third-party aggregator apps and relying on PDF menus that broke on mobile screens.",
    solution:
      "We crafted a sleek dark-luxury dining site with an interactive visual menu, 2-tap table reservation, and direct WhatsApp/card checkout.",
    techUsed: ["Next.js", "Tailwind CSS", "Framer Motion", "Stripe", "WhatsApp API"],
    results: [
      { label: "Direct Orders", value: "+160%" },
      { label: "Commission Saved", value: "25%" },
      { label: "Avg. Checkout", value: "45 sec" },
    ],
    gallery: [
      {
        title: "Interactive Tasting Menu",
        caption: "Dietary tags, chef notes, and instant add-to-order drawer.",
        gradient: "from-amber-900/50 via-purple-950 to-slate-950",
      },
      {
        title: "VIP Table Reservation Flow",
        caption: "Real-time seating selection for indoor and rooftop dining.",
        gradient: "from-violet-900/70 via-slate-950 to-amber-900/40",
      },
    ],
  },
  {
    slug: "velora-studio",
    title: "Velora Studio — Luxury Storefront",
    client: "Velora Apparel & Lifestyle",
    industry: "E-Commerce Store",
    filterCategory: "E-commerce",
    isLiveProject: false,
    result: "6.8% checkout conversion",
    bentoSpan: "lg:col-span-6",
    deviceType: "phone",
    domain: "velora-studio.pk",
    gradientFrom: "#3B0764",
    gradientVia: "#6D28D9",
    gradientTo: "#EC4899",
    accentColor: "#F472B6",
    summary:
      "High-velocity headless e-commerce storefront with instant variant switching and slide-over cart.",
    challenge:
      "Slow page reloads during seasonal drops caused cart abandonment rates above 74% on mobile 4G connections.",
    solution:
      "We built a sub-second storefront with optimistic cart updates, COD + card checkout, and micro-interactions that feel like a native app.",
    techUsed: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Shopify"],
    results: [
      { label: "Checkout Conversion", value: "6.8%" },
      { label: "Page Transition", value: "120ms" },
      { label: "Mobile Revenue", value: "+210%" },
    ],
    gallery: [
      {
        title: "Drop Lookbook & Quick-Add",
        caption: "Size selection and instant slide-over bag without page reload.",
        gradient: "from-fuchsia-900/60 via-purple-950 to-slate-950",
      },
      {
        title: "Express Mobile Checkout",
        caption: "Optimized for Pakistani COD and card payments.",
        gradient: "from-violet-900/70 via-slate-950 to-pink-900/50",
      },
    ],
  },
  {
    slug: "vanguard-legal",
    title: "Vanguard Corporate & Law Partners",
    client: "Vanguard Advocates & Consultants",
    industry: "Corporate / Law Firm",
    filterCategory: "Corporate",
    isLiveProject: false,
    result: "+190% enterprise retainers",
    bentoSpan: "lg:col-span-6",
    deviceType: "laptop",
    domain: "vanguardlegal.pk",
    gradientFrom: "#0F172A",
    gradientVia: "#1E293B",
    gradientTo: "#3B82F6",
    accentColor: "#93C5FD",
    summary:
      "Authoritative corporate & legal flagship built for board-level credibility and confidential consultation intake.",
    challenge:
      "Vanguard's outdated 2016 website failed to reflect their standing with multinational clients and lacked a structured consultation funnel.",
    solution:
      "We designed an editorial, Stripe-inspired corporate presence with practice-area deep dives, partner profiles, and encrypted intake scheduling.",
    techUsed: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Lenis"],
    results: [
      { label: "Enterprise Retainers", value: "+190%" },
      { label: "Avg. Time on Site", value: "4m 12s" },
      { label: "Core Web Vitals", value: "100%" },
    ],
    gallery: [
      {
        title: "Practice Areas Architecture",
        caption: "Structured corporate, M&A, and litigation advisory hub.",
        gradient: "from-slate-800 via-slate-950 to-blue-950",
      },
      {
        title: "Confidential Consultation Flow",
        caption: "Direct partner routing with calendar slot confirmation.",
        gradient: "from-blue-950 via-slate-950 to-indigo-950",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
