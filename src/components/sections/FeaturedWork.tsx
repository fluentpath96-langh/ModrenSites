"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState, type MouseEvent } from "react";
import {
  FILTER_TABS,
  PROJECTS,
  type FilterCategory,
  type ProjectCaseStudy,
} from "@/data/projects";
import { ProjectMockup } from "@/components/ui/ProjectMockup";

const ease = [0.22, 1, 0.36, 1] as const;

interface BentoCardProps {
  project: ProjectCaseStudy;
  isAllView: boolean;
}

function BentoProjectCard({ project, isAllView }: BentoCardProps) {
  const [cursor, setCursor] = useState({ x: 0, y: 0, active: false });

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

  const colSpanClass = isAllView ? project.bentoSpan : "lg:col-span-6";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.98 }}
      transition={{ duration: 0.4, ease }}
      className={`col-span-1 ${colSpanClass}`}
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`glass-card group relative flex h-full flex-col justify-between overflow-hidden p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1.5 ${
          project.isLiveProject
            ? "border-violet-400/30 hover:border-cyan-400/50 shadow-[0_0_40px_-14px_rgba(139,92,246,0.45)]"
            : "hover:border-white/20"
        }`}
      >
        {/* Subtle animated gradient border glow for featured live projects */}
        {project.isLiveProject && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[24px] border border-transparent bg-gradient-to-r from-violet-500/20 via-cyan-400/20 to-violet-500/20 opacity-60 [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude] p-[1px]"
          />
        )}

        {/* Top specular hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />

        {/* Cursor-following radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: cursor.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${cursor.x}px ${cursor.y}px, rgba(139, 92, 246, 0.18), rgba(6, 182, 212, 0.08) 40%, transparent 70%)`,
          }}
        />

        {/* Mockup Preview */}
        <div className="relative z-10">
          <ProjectMockup
            project={project}
            className={
              project.isLiveProject
                ? "min-h-[250px] sm:min-h-[285px]"
                : "min-h-[220px] sm:min-h-[245px]"
            }
          />
        </div>

        {/* Card Footer Info */}
        <div className="relative z-10 mt-5 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 text-xs font-medium text-slate-200">
                {project.industry}
              </span>
              {project.isLiveProject ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  Live Project
                </span>
              ) : (
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-400">
                  Concept Design
                </span>
              )}
            </div>

            {!project.isLiveProject && project.result && (
              <span className="text-xs font-semibold text-cyan-300">
                {project.result}
              </span>
            )}
          </div>

          <div>
            <h3 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
              {project.title}
            </h3>
            <p className="mt-1.5 line-clamp-2 text-sm text-slate-400">
              {project.summary}
            </p>
          </div>

          {/* Feature chips for live projects */}
          {project.isLiveProject && project.featureChips && (
            <div className="flex flex-wrap gap-2 pt-1">
              {project.featureChips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-slate-300"
                >
                  {chip}
                </span>
              ))}
            </div>
          )}

          {/* Action Links */}
          <div className="mt-2 flex flex-wrap items-center gap-3 pt-1">
            {project.isLiveProject && project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glow inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white sm:text-sm"
              >
                Visit Live Site
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-300 transition-colors hover:text-cyan-300"
            >
              <span>View Case Study</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function FeaturedWork() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterCategory === activeFilter);

  return (
    <section id="work" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-cyan-300">Selected Flagships</p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Websites Engineered to{" "}
              <span className="text-gradient-brand">Win Markets</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Live client platforms alongside concept flagships across
              education, services, healthcare, hospitality, e-commerce, and
              corporate law.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by industry"
            className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur-md"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab)}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                    isActive
                      ? "text-white"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-600/80 via-blue-600/75 to-cyan-500/75 shadow-[0_0_20px_-4px_rgba(124,58,237,0.6)]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <BentoProjectCard
                key={project.slug}
                project={project}
                isAllView={activeFilter === "All"}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
