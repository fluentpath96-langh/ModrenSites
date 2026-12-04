"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Code2,
  Gauge,
  HeartPulse,
  LifeBuoy,
  Palette,
  ShoppingBag,
} from "lucide-react";
import { useState, type ComponentType, type MouseEvent } from "react";

interface ServiceItem {
  title: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
  accent: string;
}

const SERVICES: ServiceItem[] = [
  {
    title: "Custom Web Design",
    description:
      "Bespoke, Awwwards-grade UI/UX tailored to your brand identity — never generic templates.",
    icon: Palette,
    accent: "text-violet-400",
  },
  {
    title: "Web Development",
    description:
      "Production-grade Next.js & React engineering with sub-second loads and clean architecture.",
    icon: Code2,
    accent: "text-blue-400",
  },
  {
    title: "E-commerce",
    description:
      "High-converting storefronts with instant variant switching, slide-over carts, and COD/card checkout.",
    icon: ShoppingBag,
    accent: "text-pink-400",
  },
  {
    title: "Real Estate Portals",
    description:
      "Interactive property showcases, floorplan explorers, and direct WhatsApp viewing bookings.",
    icon: Building2,
    accent: "text-amber-400",
  },
  {
    title: "Healthcare & Clinic Websites",
    description:
      "High-trust patient portals with 30-second specialist booking, department search, and lab access.",
    icon: HeartPulse,
    accent: "text-cyan-400",
  },
  {
    title: "SEO & Performance",
    description:
      "90+ Lighthouse scores, structured schema, and technical SEO built into every page from day one.",
    icon: Gauge,
    accent: "text-emerald-400",
  },
  {
    title: "Maintenance & Support",
    description:
      "Proactive updates, uptime monitoring, speed audits, and priority WhatsApp support.",
    icon: LifeBuoy,
    accent: "text-indigo-400",
  },
];

const INDUSTRIES = [
  "Real Estate",
  "Clinics",
  "Hospitals",
  "Schools",
  "Restaurants",
  "Law Firms",
  "Startups",
  "E-commerce",
];

function SpotlightServiceCard({
  service,
  index,
}: {
  service: ServiceItem;
  index: number;
}) {
  const [cursor, setCursor] = useState({ x: 0, y: 0, active: false });
  const Icon = service.icon;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setCursor((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass-card group relative overflow-hidden p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
    >
      {/* Top hairline highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />

      {/* Mouse-following radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: cursor.active ? 1 : 0,
          background: `radial-gradient(340px circle at ${cursor.x}px ${cursor.y}px, rgba(139, 92, 246, 0.2), rgba(6, 182, 212, 0.08) 45%, transparent 72%)`,
        }}
      />

      <div className="relative z-10">
        <motion.div
          whileHover={{ rotate: [0, -8, 8, 0], scale: 1.08 }}
          transition={{ duration: 0.45 }}
          className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
        >
          <Icon className={`h-6 w-6 ${service.accent}`} />
        </motion.div>

        <h3 className="font-display mt-5 text-xl font-bold tracking-tight text-white">
          {service.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
          {service.description}
        </p>
      </div>
    </motion.div>
  );
}

export function Services() {
  return (
    <section id="services" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-cyan-300">What We Do</p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
            Full-Stack Digital{" "}
            <span className="text-gradient-brand">Capabilities</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Everything required to take your business from an outdated online
            presence to a fast, high-converting digital flagship.
          </p>
        </div>

        {/* 7 Glass Service Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <SpotlightServiceCard
              key={service.title}
              service={service}
              index={idx}
            />
          ))}
        </div>

        {/* Second Block: Industries We Serve (Horizontally Scrolling Glossy Pill Row) */}
        <div className="mt-16 sm:mt-20">
          <p className="mb-5 text-center text-xs font-medium tracking-wide text-slate-400 sm:text-sm">
            Industries We Serve
          </p>

          <div
            className="relative overflow-hidden py-2"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
            }}
          >
            <div className="animate-marquee flex gap-3.5">
              {[...INDUSTRIES, ...INDUSTRIES].map((industry, i) => (
                <span
                  key={`${industry}-${i}`}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md transition-colors hover:border-cyan-400/40 hover:bg-white/[0.08] hover:text-white"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400" />
                  {industry}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
