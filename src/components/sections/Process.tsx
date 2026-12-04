"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Compass, Headphones, Layers, Rocket, Terminal } from "lucide-react";
import { useRef, type ComponentType } from "react";

interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
}

const STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery",
    subtitle: "Strategy & Architecture",
    description:
      "We audit your business goals, target audience, and competitors to map a conversion-first site structure.",
    icon: Compass,
  },
  {
    number: "02",
    title: "Design",
    subtitle: "Bespoke Visual Identity",
    description:
      "High-craft dark or light luxury UI, typography, and interactive prototypes tailored to your brand.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Development",
    subtitle: "Next.js & Motion Engineering",
    description:
      "Clean, responsive code with sub-second page loads, SEO schema, and butter-smooth animations.",
    icon: Terminal,
  },
  {
    number: "04",
    title: "Launch",
    subtitle: "QA, Speed & Go-Live",
    description:
      "90+ Lighthouse verification, domain & SSL setup, analytics integration, and zero-downtime deployment.",
    icon: Rocket,
  },
  {
    number: "05",
    title: "Support",
    subtitle: "Growth & Maintenance",
    description:
      "Ongoing performance monitoring, content updates, and priority WhatsApp support whenever you need us.",
    icon: Headphones,
  },
];

export function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-cyan-300">How We Work</p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
            From Idea to{" "}
            <span className="text-gradient-brand">Digital Flagship</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            A transparent, 5-step engineering workflow built to ship fast
            without sacrificing craft.
          </p>
        </div>

        {/* Vertical Animated Timeline */}
        <div ref={containerRef} className="relative mx-auto mt-14 max-w-3xl">
          {/* Background track line */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-5 w-px bg-white/10 sm:left-6"
          />

          {/* Scroll-drawn glowing gradient line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: "top" }}
            className="absolute top-2 bottom-2 left-5 w-[2px] -translate-x-[0.5px] bg-gradient-to-b from-violet-500 via-blue-500 to-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.6)] sm:left-6"
          />

          <div className="space-y-8 sm:space-y-10">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  className="relative pl-14 sm:pl-18"
                >
                  {/* Glowing Node */}
                  <div className="absolute top-5 left-2.5 flex h-6 w-6 items-center justify-center rounded-full border border-cyan-400/50 bg-[#07070A] shadow-[0_0_20px_rgba(139,92,246,0.75)] sm:left-3.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-violet-400 to-cyan-300" />
                  </div>

                  <div className="glass-card p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05]">
                          <Icon className="h-5 w-5 text-cyan-300" />
                        </span>
                        <div>
                          <span className="text-xs font-semibold text-violet-300">
                            Step {step.number} — {step.subtitle}
                          </span>
                          <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                            {step.title}
                          </h3>
                        </div>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
