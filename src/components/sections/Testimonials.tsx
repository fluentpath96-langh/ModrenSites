"use client";

import { Star } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  initials: string;
  gradient: string;
  quote: string;
}

const TESTIMONIALS_ROW_1: Testimonial[] = [
  {
    name: "Tariq Mahmood",
    role: "Director, Aurelia Estates DHA",
    initials: "TM",
    gradient: "from-violet-500 to-indigo-500",
    quote:
      "Our property inquiries jumped 240% in the first 60 days. Clients constantly compliment how modern and fast our site feels.",
  },
  {
    name: "Dr. Ayesha Siddiqui",
    role: "Founder, MedCore Specialist Clinic",
    initials: "AS",
    gradient: "from-cyan-500 to-blue-500",
    quote:
      "Patients now book appointments in under 30 seconds on their phones. Our front-desk call load dropped immediately.",
  },
  {
    name: "Bilal Qureshi",
    role: "CEO, Horizon Medical Complex",
    initials: "BQ",
    gradient: "from-blue-500 to-violet-500",
    quote:
      "ModernSites turned a confusing legacy portal into an effortless 24/7 hospital hub with instant lab report access.",
  },
  {
    name: "Zainab Malik",
    role: "Managing Partner, Saffron House",
    initials: "ZM",
    gradient: "from-amber-500 to-rose-500",
    quote:
      "Direct table bookings and commission-free orders grew 160%. The dark-luxury aesthetic matches our dining room.",
  },
];

const TESTIMONIALS_ROW_2: Testimonial[] = [
  {
    name: "Hamza Sheikh",
    role: "Founder, Velora Studio",
    initials: "HS",
    gradient: "from-fuchsia-500 to-violet-500",
    quote:
      "Our mobile checkout conversion hit 6.8% right after launch. Transitions feel as smooth as a native iOS app.",
  },
  {
    name: "Barrister Omar Farooq",
    role: "Senior Partner, Vanguard Legal",
    initials: "OF",
    gradient: "from-slate-500 to-blue-500",
    quote:
      "Enterprise clients judge you by your digital presence. ModernSites gave our firm the exact board-level credibility we needed.",
  },
  {
    name: "Sanaullah Khan",
    role: "Principal, Beaconcrest Academy",
    initials: "SK",
    gradient: "from-emerald-500 to-cyan-500",
    quote:
      "Admissions inquiries doubled after our new campus portal went live. Parents love the clean mobile experience.",
  },
  {
    name: "Usman Tariq",
    role: "Co-Founder, FinPulse SaaS",
    initials: "UT",
    gradient: "from-violet-500 to-cyan-400",
    quote:
      "Hassan and his team delivered a 99 Lighthouse score on schedule. Easily the best web investment we have made.",
  },
];

function ReviewCard({ item }: { item: Testimonial }) {
  return (
    <div className="glass-card flex w-[320px] shrink-0 flex-col justify-between p-6 sm:w-[380px]">
      <div>
        <div className="flex items-center gap-1 text-amber-400">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-amber-400" />
          ))}
        </div>
        <p className="mt-4 text-sm leading-relaxed text-slate-300">
          &ldquo;{item.quote}&rdquo;
        </p>
      </div>

      <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${item.gradient} text-xs font-bold text-white`}
        >
          {item.initials}
        </div>
        <div>
          <p className="font-display text-sm font-semibold text-white">
            {item.name}
          </p>
          <p className="text-xs text-slate-400">{item.role}</p>
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-cyan-300">Client Proof</p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
            Trusted by{" "}
            <span className="text-gradient-brand">Ambitious Founders</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Real feedback from business owners, doctors, and executives across
            Pakistan and beyond.
          </p>
        </div>
      </div>

      {/* Double-row auto-scrolling marquee, pauses on hover */}
      <div
        className="mt-12 space-y-5"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        }}
      >
        <div className="animate-marquee flex gap-5">
          {[...TESTIMONIALS_ROW_1, ...TESTIMONIALS_ROW_1].map((item, idx) => (
            <ReviewCard key={`r1-${item.name}-${idx}`} item={item} />
          ))}
        </div>

        <div className="animate-marquee-reverse flex gap-5">
          {[...TESTIMONIALS_ROW_2, ...TESTIMONIALS_ROW_2].map((item, idx) => (
            <ReviewCard key={`r2-${item.name}-${idx}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
