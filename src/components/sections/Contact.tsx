"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  User,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { BRAND } from "@/lib/brand";
import { GlassCard } from "@/components/ui/GlassCard";

interface FormState {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  projectType: "",
  budget: "",
  message: "",
};

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [botcheck, setBotcheck] = useState("");
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) {
      next.email = "Please enter a valid email.";
    }
    if (!form.phone.trim() || form.phone.trim().length < 7) {
      next.phone = "Please enter your phone or WhatsApp number.";
    }
    if (!form.projectType) next.projectType = "Select a project type.";
    if (!form.budget) next.budget = "Select a budget range.";
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Tell us a bit about your project (min 10 chars).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;
    if (botcheck) return; // Honeypot triggered

    const accessKey = process.env.NEXT_PUBLIC_FORM_KEY;
    if (!accessKey) {
      setSubmitError(
        "Form key is not configured. Please message us directly on WhatsApp (03002231310)."
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New ModernSites Inquiry: ${form.projectType} (${form.name})`,
          from_name: "ModernSites Contact Form",
          name: form.name,
          email: form.email,
          phone: form.phone,
          project_type: form.projectType,
          budget: form.budget,
          message: form.message,
          botcheck,
        }),
      });

      const data = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to send inquiry.");
      }

      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try WhatsApp instead."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Headline, Info Cards & Dark Google Map */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <p className="text-sm font-medium text-cyan-300">Start a Project</p>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
                Let&apos;s Build Something{" "}
                <span className="text-gradient-brand">Extraordinary</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                Ready for a website that commands authority and converts
                visitors? Reach out directly or send your project brief.
              </p>

              {/* Glass Info Cards */}
              <div className="mt-7 space-y-3.5">
                <GlassCard className="p-4 sm:p-5">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05]">
                      <Phone className="h-5 w-5 text-cyan-300" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-slate-400">
                        Call / WhatsApp
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-3">
                        <a
                          href={BRAND.telHref}
                          className="font-display text-base font-semibold text-white transition-colors hover:text-cyan-300"
                        >
                          {BRAND.phoneDisplay}
                        </a>
                        <a
                          href="https://wa.me/923002231310"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300 transition-colors hover:bg-emerald-500/25"
                        >
                          <MessageCircle className="h-3 w-3" />
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                </GlassCard>

                <GlassCard className="p-4 sm:p-5">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05]">
                      <MapPin className="h-5 w-5 text-violet-300" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-slate-400">
                        Visit us
                      </p>
                      <p className="mt-1 text-sm font-medium text-white">
                        Ghazi Road, Punjab Cooperative Society, Lahore
                      </p>
                    </div>
                  </div>
                </GlassCard>

                <GlassCard className="p-4 sm:p-5">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05]">
                      <User className="h-5 w-5 text-blue-300" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-slate-400">
                        Founder
                      </p>
                      <p className="mt-1 font-display text-base font-semibold text-white">
                        {BRAND.founder}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </div>
            </div>

            {/* Dark-styled Google Map */}
            <GlassCard className="overflow-hidden p-2">
              <div className="relative h-52 w-full overflow-hidden rounded-2xl border border-white/10">
                <iframe
                  title="ModernSites Lahore Office Location"
                  src="https://maps.google.com/maps?q=Ghazi+Road,+Punjab+Cooperative+Society,+Lahore,+Pakistan&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 grayscale invert-[0.9] hue-rotate-180 contrast-95"
                />
              </div>
            </GlassCard>
          </div>

          {/* Right Column: Glass Contact Form */}
          <div className="lg:col-span-7">
            <GlassCard className="p-6 sm:p-9">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[420px] flex-col items-center justify-center text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/15 text-emerald-300 shadow-[0_0_32px_rgba(16,185,129,0.35)]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-display mt-5 text-2xl font-bold text-white sm:text-3xl">
                    Brief Received!
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-slate-400 sm:text-base">
                    Thanks, {form.name}. {BRAND.founder} will review your{" "}
                    {form.projectType} inquiry and reach out shortly on{" "}
                    {form.phone}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(INITIAL_FORM);
                      setSubmitted(false);
                    }}
                    className="mt-7 rounded-full border border-white/15 bg-white/[0.05] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                  >
                    Send Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Hidden honeypot field for spam protection */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    tabIndex={-1}
                    autoComplete="off"
                    checked={Boolean(botcheck)}
                    onChange={(e) => setBotcheck(e.target.checked ? "1" : "")}
                    className="hidden"
                    aria-hidden="true"
                  />
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Name */}
                    <div className="relative">
                      <input
                        id="contact-name"
                        type="text"
                        placeholder=" "
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        className="peer w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 pt-6 pb-2.5 text-sm text-white outline-none transition-colors focus:border-cyan-400/70"
                      />
                      <label
                        htmlFor="contact-name"
                        className="pointer-events-none absolute top-2 left-4 text-[11px] font-medium text-slate-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-cyan-300"
                      >
                        Your Name
                      </label>
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-rose-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="relative">
                      <input
                        id="contact-email"
                        type="email"
                        placeholder=" "
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        className="peer w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 pt-6 pb-2.5 text-sm text-white outline-none transition-colors focus:border-cyan-400/70"
                      />
                      <label
                        htmlFor="contact-email"
                        className="pointer-events-none absolute top-2 left-4 text-[11px] font-medium text-slate-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-cyan-300"
                      >
                        Email Address
                      </label>
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-rose-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="relative">
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder=" "
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      className="peer w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 pt-6 pb-2.5 text-sm text-white outline-none transition-colors focus:border-cyan-400/70"
                    />
                    <label
                      htmlFor="contact-phone"
                      className="pointer-events-none absolute top-2 left-4 text-[11px] font-medium text-slate-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-cyan-300"
                    >
                      Phone / WhatsApp Number
                    </label>
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Project Type */}
                    <div>
                      <label
                        htmlFor="contact-type"
                        className="mb-1.5 block text-xs font-medium text-slate-400"
                      >
                        Project Type
                      </label>
                      <select
                        id="contact-type"
                        value={form.projectType}
                        onChange={(e) =>
                          setForm({ ...form, projectType: e.target.value })
                        }
                        className="w-full rounded-2xl border border-white/12 bg-[#0D0E14] px-4 py-3.5 text-sm text-white outline-none transition-colors focus:border-cyan-400/70"
                      >
                        <option value="">Select industry / type</option>
                        <option value="Real Estate Portal">
                          Real Estate Portal
                        </option>
                        <option value="Clinic / Hospital Website">
                          Clinic / Hospital Website
                        </option>
                        <option value="Restaurant & Ordering">
                          Restaurant &amp; Ordering
                        </option>
                        <option value="E-Commerce Store">
                          E-Commerce Store
                        </option>
                        <option value="Corporate / Law Firm">
                          Corporate / Law Firm
                        </option>
                        <option value="Custom Web Application">
                          Custom Web Application
                        </option>
                      </select>
                      {errors.projectType && (
                        <p className="mt-1.5 text-xs text-rose-400">
                          {errors.projectType}
                        </p>
                      )}
                    </div>

                    {/* Budget Range */}
                    <div>
                      <label
                        htmlFor="contact-budget"
                        className="mb-1.5 block text-xs font-medium text-slate-400"
                      >
                        Budget Range
                      </label>
                      <select
                        id="contact-budget"
                        value={form.budget}
                        onChange={(e) =>
                          setForm({ ...form, budget: e.target.value })
                        }
                        className="w-full rounded-2xl border border-white/12 bg-[#0D0E14] px-4 py-3.5 text-sm text-white outline-none transition-colors focus:border-cyan-400/70"
                      >
                        <option value="">Select budget range</option>
                        <option value="PKR 80,000 – 150,000">
                          PKR 80,000 – 150,000
                        </option>
                        <option value="PKR 150,000 – 300,000">
                          PKR 150,000 – 300,000
                        </option>
                        <option value="PKR 300,000+">PKR 300,000+</option>
                        <option value="International ($1,000+)">
                          International ($1,000+)
                        </option>
                      </select>
                      {errors.budget && (
                        <p className="mt-1.5 text-xs text-rose-400">
                          {errors.budget}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="relative">
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder=" "
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      className="peer w-full resize-none rounded-2xl border border-white/12 bg-white/[0.04] px-4 pt-6 pb-3 text-sm text-white outline-none transition-colors focus:border-cyan-400/70"
                    />
                    <label
                      htmlFor="contact-message"
                      className="pointer-events-none absolute top-2.5 left-4 text-[11px] font-medium text-slate-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2.5 peer-focus:text-[11px] peer-focus:text-cyan-300"
                    >
                      Tell us about your project &amp; goals
                    </label>
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-2xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-300 sm:text-sm"
                    >
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-glow inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-medium text-white disabled:opacity-60"
                  >
                    {submitting ? "Sending Inquiry..." : "Send Project Inquiry"}
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
