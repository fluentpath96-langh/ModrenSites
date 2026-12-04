import Image from "next/image";
import type { ProjectCaseStudy } from "@/data/projects";

interface ProjectMockupProps {
  project: ProjectCaseStudy;
  className?: string;
}

export function ProjectMockup({ project, className = "" }: ProjectMockupProps) {
  const gradientStyle = {
    backgroundImage: `linear-gradient(135deg, ${project.gradientFrom} 0%, ${project.gradientVia} 52%, ${project.gradientTo} 100%)`,
  };

  // Real client project with captured desktop + overlapping mobile screenshots
  if (project.desktopScreenshot) {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl border border-white/10 bg-[#090A10] p-3.5 sm:p-5 ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 opacity-35 blur-2xl"
          style={gradientStyle}
        />

        {/* Main Desktop Browser Frame */}
        <div className="relative z-10 overflow-hidden rounded-xl border border-white/15 bg-[#0B0C14]/95 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)] transition-transform duration-500 group-hover:scale-[1.02]">
          <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-400/80" />
              <span className="h-2 w-2 rounded-full bg-amber-400/80" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            </div>
            <span className="rounded-full bg-white/[0.06] px-3 py-0.5 text-[10px] text-slate-300">
              {project.domain}
            </span>
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: project.accentColor }}
            />
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#07070A]">
            <Image
              src={project.desktopScreenshot}
              alt={`${project.title} desktop screenshot`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </div>

        {/* Overlapping Mobile Phone Frame at Bottom-Right */}
        {project.mobileScreenshot && (
          <div className="absolute right-3 bottom-2 z-20 w-[86px] rounded-[18px] border border-white/25 bg-[#07070A] p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.9)] transition-transform duration-500 group-hover:-translate-y-1 sm:right-5 sm:bottom-3 sm:w-[104px] sm:rounded-[22px]">
            <div className="mx-auto mb-1 h-1 w-7 rounded-full bg-white/20" />
            <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[12px] border border-white/10 bg-[#0B0C14] sm:rounded-[15px]">
              <Image
                src={project.mobileScreenshot}
                alt={`${project.title} mobile screenshot`}
                fill
                sizes="120px"
                className="object-cover object-top"
              />
            </div>
          </div>
        )}
      </div>
    );
  }

  if (project.deviceType === "phone") {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0A0B12] p-5 ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45 blur-2xl"
          style={gradientStyle}
        />
        <div className="relative z-10 w-[185px] rounded-[28px] border border-white/20 bg-[#07070A] p-2.5 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)] transition-transform duration-500 group-hover:scale-[1.04]">
          <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-white/15" />
          <div
            className="relative overflow-hidden rounded-[20px] border border-white/10 p-3.5"
            style={gradientStyle}
          >
            <div className="flex items-center justify-between">
              <span className="h-2 w-10 rounded-full bg-white/30" />
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: project.accentColor }}
              />
            </div>
            <p className="font-display mt-4 text-xs font-bold leading-snug text-white">
              {project.domain}
            </p>
            <p className="mt-1 text-[10px] leading-relaxed text-white/75">
              {project.industry}
            </p>
            <div className="mt-4 space-y-1.5">
              <div className="flex h-6 items-center rounded-lg border border-white/15 bg-black/25 px-2">
                <span className="h-1.5 w-14 rounded-full bg-white/40" />
              </div>
              <div className="flex h-6 items-center justify-between rounded-lg border border-white/15 bg-white/15 px-2">
                <span className="h-1.5 w-10 rounded-full bg-white/70" />
                <span className="text-[9px] font-semibold text-white">→</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-[#090A10] p-4 sm:p-5 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 opacity-40 blur-2xl"
        style={gradientStyle}
      />
      <div className="relative z-10 overflow-hidden rounded-xl border border-white/15 bg-[#0B0C14]/90 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)] transition-transform duration-500 group-hover:scale-[1.03]">
        <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-400/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          </div>
          <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[10px] text-slate-300">
            {project.domain}
          </span>
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: project.accentColor }}
          />
        </div>

        <div className="relative p-4 sm:p-5" style={gradientStyle}>
          <div className="flex items-center justify-between">
            <span className="rounded-full border border-white/20 bg-black/25 px-2.5 py-0.5 text-[10px] font-medium text-white/90 backdrop-blur-sm">
              {project.industry}
            </span>
            {project.result && (
              <span className="text-[11px] font-semibold text-white/90">
                {project.result}
              </span>
            )}
          </div>

          <div className="mt-5">
            <div className="h-2.5 w-3/4 rounded-full bg-white/85" />
            <div className="mt-2 h-2 w-1/2 rounded-full bg-white/40" />
          </div>

          {project.results && (
            <div className="mt-5 grid grid-cols-3 gap-2">
              {project.results.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-lg border border-white/15 bg-black/25 p-2 backdrop-blur-sm"
                >
                  <p className="font-display text-xs font-bold text-white sm:text-sm">
                    {metric.value}
                  </p>
                  <p className="truncate text-[9px] text-white/70">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
