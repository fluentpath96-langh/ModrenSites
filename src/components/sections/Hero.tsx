"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Building2,
  CalendarCheck,
  Play,
  ShieldCheck,
  Stethoscope,
  Zap,
} from "lucide-react";
import { useRef } from "react";
import { BRAND } from "@/lib/brand";
import { GradientButton } from "@/components/ui/GradientButton";

const ease = [0.22, 1, 0.36, 1] as const;

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.85,
      staggerChildren: 0.11,
    },
  },
};

const fadeUpItem = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease },
  },
};

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Parallax depth transforms for the 3 floating browser windows
  const leftParallaxY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const centerParallaxY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const rightParallaxY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden pt-10 pb-20 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32"
    >
      {/* Animated gradient orbs behind hero */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 40, -25, 0],
            y: [0, -30, 20, 0],
            scale: [1, 1.08, 0.96, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-8%] left-[12%] h-[340px] w-[340px] rounded-full bg-violet-600/28 blur-[120px] sm:h-[480px] sm:w-[480px]"
        />
        <motion.div
          animate={{
            x: [0, -45, 30, 0],
            y: [0, 35, -20, 0],
            scale: [1, 0.94, 1.06, 1],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[8%] right-[8%] h-[300px] w-[300px] rounded-full bg-blue-500/22 blur-[120px] sm:h-[440px] sm:w-[440px]"
        />
        <motion.div
          animate={{
            x: [0, 25, -30, 0],
            y: [0, -20, 25, 0],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[5%] left-1/2 h-[260px] w-[420px] -translate-x-1/2 rounded-full bg-cyan-400/18 blur-[130px]"
        />
      </div>

      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="grid grid-cols-12 gap-y-10 sm:gap-y-14">
          {/* Staggered Hero Copy & CTAs */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="col-span-12 mx-auto max-w-4xl text-center"
          >
            <motion.div variants={fadeUpItem} className="mb-6 flex justify-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-4 py-1.5 text-xs font-medium text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md sm:text-sm">
                <span className="text-cyan-400">✦</span>
                <span>Now booking new projects</span>
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUpItem}
              className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.04em] text-white sm:text-6xl lg:text-[4.65rem]"
            >
              We Build Websites That Make{" "}
              <span className="text-gradient-shimmer">
                Your Business Look Unforgettable
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUpItem}
              className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:mt-6 sm:text-lg"
            >
              Bespoke, ultra-fast digital flagships engineered for real estate,
              clinics, hospitals, restaurants, e-commerce, and ambitious
              corporate brands.
            </motion.p>

            <motion.div
              variants={fadeUpItem}
              className="mt-8 flex flex-col items-stretch justify-center gap-3.5 sm:mt-9 sm:flex-row sm:items-center sm:gap-4"
            >
              <GradientButton
                href={BRAND.whatsappHref}
                external
                size="lg"
                className="w-full sm:w-auto"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" />
              </GradientButton>
              <GradientButton
                href="#work"
                variant="glass"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Play className="h-4 w-4 text-cyan-400" />
                Explore Featured Work
              </GradientButton>
            </motion.div>
          </motion.div>

          {/* Floating Cluster of 3 Glossy Browser-Window Mockups */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 1.32, ease }}
            className="col-span-12 relative mt-2 lg:mt-6"
          >
            <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center lg:gap-0">
              {/* 1. Left Browser Mockup: Clinic */}
              <motion.div
                style={{ y: leftParallaxY }}
                className="lg:col-span-3 lg:-mr-8 lg:translate-y-8 lg:z-10"
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
                  className="glass-card p-3.5 lg:-rotate-2 transition-transform duration-300 hover:rotate-0"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    </div>
                    <span className="rounded-full bg-white/[0.06] px-3 py-0.5 text-[11px] text-slate-300">
                      medcore-clinic.pk
                    </span>
                    <Stethoscope className="h-3.5 w-3.5 text-cyan-400" />
                  </div>

                  <div className="mt-3 rounded-2xl border border-white/10 bg-gradient-to-br from-[#0F172A] to-[#090B12] p-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/15 px-2.5 py-0.5 text-[11px] font-medium text-cyan-300">
                      <CalendarCheck className="h-3 w-3" />
                      Clinic Portal
                    </span>
                    <p className="font-display mt-2.5 text-base font-semibold text-white">
                      Book Specialists in 30 Seconds
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Instant slot booking, doctor profiles &amp; automated reminders.
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
                        <p className="text-[10px] text-slate-400">Next Slot</p>
                        <p className="mt-0.5 text-xs font-semibold text-white">
                          Today, 4:30 PM
                        </p>
                      </div>
                      <div className="rounded-xl border border-cyan-400/20 bg-cyan-500/10 p-2.5">
                        <p className="text-[10px] text-cyan-300">Patient Rating</p>
                        <p className="mt-0.5 text-xs font-semibold text-white">
                          4.98 / 5.0
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* 2. Center Foreground Browser Mockup: Real Estate */}
              <motion.div
                style={{ y: centerParallaxY }}
                className="lg:col-span-6 lg:z-20"
              >
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
                  className="glass-card p-4 sm:p-5 shadow-[0_32px_96px_-20px_rgba(124,58,237,0.4)]"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    </div>
                    <div className="rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1 text-[11px] text-slate-300 sm:px-4 sm:text-xs">
                      https://aurelia-estates.pk
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                      <Zap className="h-3 w-3" /> 99 Score
                    </span>
                  </div>

                  <div className="mt-4 rounded-2xl border border-white/10 bg-gradient-to-br from-[#141527] via-[#0B0D16] to-[#08090F] p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-white">
                        <Building2 className="h-4 w-4 text-violet-400" />
                        AURELIA ESTATES
                      </span>
                      <span className="rounded-full bg-violet-500/20 px-3 py-1 text-[11px] font-medium text-violet-300">
                        Real Estate Flagship
                      </span>
                    </div>

                    <h2 className="font-display mt-5 text-xl font-bold tracking-tight text-white sm:text-3xl">
                      Architectural Living in DHA Lahore
                    </h2>
                    <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-400 sm:text-sm">
                      Interactive floorplans, private viewing bookings via
                      WhatsApp, and sub-second page transitions.
                    </p>

                    <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3">
                      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 sm:p-3">
                        <p className="text-[10px] text-slate-400 sm:text-[11px]">
                          Load Speed
                        </p>
                        <p className="font-display mt-1 text-base font-bold text-cyan-300 sm:text-lg">
                          0.4s
                        </p>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 sm:p-3">
                        <p className="text-[10px] text-slate-400 sm:text-[11px]">
                          Lead Lift
                        </p>
                        <p className="font-display mt-1 text-base font-bold text-violet-300 sm:text-lg">
                          +3.4x
                        </p>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 sm:p-3">
                        <p className="text-[10px] text-slate-400 sm:text-[11px]">
                          Mobile UX
                        </p>
                        <p className="font-display mt-1 text-base font-bold text-white sm:text-lg">
                          100%
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* 3. Right Browser Mockup: Hospital */}
              <motion.div
                style={{ y: rightParallaxY }}
                className="lg:col-span-3 lg:-ml-8 lg:translate-y-8 lg:z-10"
              >
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut" }}
                  className="glass-card p-3.5 lg:rotate-2 transition-transform duration-300 hover:rotate-0"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    </div>
                    <span className="rounded-full bg-white/[0.06] px-3 py-0.5 text-[11px] text-slate-300">
                      horizon-hospital.pk
                    </span>
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                  </div>

                  <div className="mt-3 rounded-2xl border border-white/10 bg-gradient-to-br from-[#151126] to-[#090A10] p-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-500/15 px-2.5 py-0.5 text-[11px] font-medium text-violet-300">
                      <Activity className="h-3 w-3" />
                      Hospital Network
                    </span>
                    <p className="font-display mt-2.5 text-base font-semibold text-white">
                      24/7 Emergency &amp; Lab Reports
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Department directory, online lab diagnostics &amp; triage.
                    </p>
                    <div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
                      <div>
                        <p className="text-[10px] text-slate-400">Departments</p>
                        <p className="text-xs font-semibold text-white">
                          18+ Specialists
                        </p>
                      </div>
                      <span className="rounded-full bg-emerald-500/20 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                        24/7 Live
                      </span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
