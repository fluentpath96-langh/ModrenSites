import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Layers, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { GlassCard } from "@/components/ui/GlassCard";
import { GradientButton } from "@/components/ui/GradientButton";
import { ProjectMockup } from "@/components/ui/ProjectMockup";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { BRAND } from "@/lib/brand";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Case Study Not Found — ModernSites" };
  }
  return {
    title: `${project.title} — Case Study | ModernSites`,
    description: project.summary,
  };
}

async function CaseStudyContent({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="flex-1 py-12 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-white/20 hover:text-white sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Featured Work
        </Link>

        {/* Overview / Hero Banner */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-violet-400/30 bg-violet-500/15 px-3.5 py-1 text-xs font-medium text-violet-200">
                {project.industry}
              </span>
              {project.isLiveProject ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-medium text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Live Project
                </span>
              ) : (
                project.result && (
                  <span className="rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-300">
                    {project.result}
                  </span>
                )
              )}
            </div>

            <h1 className="font-display mt-5 text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              {project.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
              {project.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-400">
              <span>
                <strong className="text-white">Client:</strong> {project.client}
              </span>
              <span>•</span>
              <span>
                <strong className="text-white">Domain:</strong> {project.domain}
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.isLiveProject && project.liveUrl && (
                <GradientButton href={project.liveUrl} external size="lg">
                  Visit Live Site
                  <ArrowUpRight className="h-4 w-4" />
                </GradientButton>
              )}
              <GradientButton
                href={BRAND.whatsappHref}
                external
                variant={project.isLiveProject ? "glass" : "primary"}
                size="lg"
              >
                Build Something Like This
                <ArrowUpRight className="h-4 w-4" />
              </GradientButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <GlassCard className="p-4 sm:p-5">
              <ProjectMockup project={project} className="min-h-[280px] sm:min-h-[340px]" />
            </GlassCard>
          </div>
        </div>

        {/* Results Strip (only for concept projects that have metrics) */}
        {!project.isLiveProject && project.results && (
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
            {project.results.map((metric) => (
              <GlassCard key={metric.label} className="p-6 text-center">
                <p className="font-display text-3xl font-bold text-gradient-brand sm:text-4xl">
                  {metric.value}
                </p>
                <p className="mt-2 text-sm text-slate-400">{metric.label}</p>
              </GlassCard>
            ))}
          </div>
        )}

        {/* Challenge & Solution */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <GlassCard className="p-7 sm:p-8 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-rose-500/10 px-3 py-1 text-xs font-medium text-rose-300">
              <Sparkles className="h-3.5 w-3.5" />
              The Challenge
            </div>
            <h2 className="font-display mt-4 text-2xl font-bold text-white">
              What Needed Solving
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {project.challenge}
            </p>
          </GlassCard>

          <GlassCard className="p-7 sm:p-8 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" />
              The Solution
            </div>
            <h2 className="font-display mt-4 text-2xl font-bold text-white">
              How ModernSites Engineered It
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {project.solution}
            </p>
          </GlassCard>
        </div>

        {/* Features & Technology Stack */}
        <GlassCard className="mt-6 p-7 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <Layers className="h-5 w-5 text-violet-400" />
              <h2 className="font-display text-xl font-bold text-white">
                {project.isLiveProject ? "Features & Stack" : "Technology Stack"}
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {(project.featureChips ?? []).map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-cyan-400/25 bg-cyan-500/10 px-4 py-1.5 text-xs font-medium text-cyan-200 sm:text-sm"
                >
                  {chip}
                </span>
              ))}
              {project.techUsed.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/12 bg-white/[0.05] px-4 py-1.5 text-xs font-medium text-slate-200 sm:text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Screenshots Gallery */}
        <div className="mt-14">
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Screenshots Gallery
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Key screens and responsive views designed for {project.client}.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {project.gallery.map((item) => (
              <GlassCard key={item.title} className="p-4 sm:p-5">
                {item.imageSrc ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#07070A]">
                    <Image
                      src={item.imageSrc}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top"
                    />
                  </div>
                ) : (
                  <div
                    className={`relative flex h-52 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${item.gradient} p-5`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="h-2 w-12 rounded-full bg-white/30" />
                      <span className="rounded-full bg-black/30 px-2.5 py-0.5 text-[10px] text-white/80">
                        {project.domain}
                      </span>
                    </div>
                    <div>
                      <div className="h-2.5 w-2/3 rounded-full bg-white/75" />
                      <div className="mt-2 h-2 w-1/2 rounded-full bg-white/35" />
                    </div>
                  </div>
                )}
                <h3 className="font-display mt-4 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-slate-400">{item.caption}</p>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <GlassCard className="mt-16 p-8 text-center sm:p-12">
          <h2 className="font-display text-2xl font-bold text-white sm:text-4xl">
            Want a Website Like {project.client}?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
            Talk directly with {BRAND.founder} on WhatsApp ({BRAND.phoneIntl})
            and let&apos;s plan your custom website.
          </p>
          <div className="mt-7 flex justify-center">
            <GradientButton href={BRAND.whatsappHref} external size="lg">
              Start Your Project
              <ArrowUpRight className="h-4 w-4" />
            </GradientButton>
          </div>
        </GlassCard>
      </div>
    </main>
  );
}

export default function CaseStudyPage({ params }: PageProps) {
  return (
    <>
      <Navbar />
      <Suspense
        fallback={
          <main className="flex-1 py-20">
            <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
              <div className="glass-card h-96 animate-pulse p-8" />
            </div>
          </main>
        }
      >
        <CaseStudyContent params={params} />
      </Suspense>
    </>
  );
}
