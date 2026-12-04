"use client";

import { MessageCircle } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/923002231310?text=Hi%20ModernSites%2C%20I%20want%20a%20website%20for%20my%20business.";

export function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with ModernSites"
      className="fixed right-5 bottom-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 text-white shadow-[0_8px_30px_rgba(16,185,129,0.55)] transition-transform duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 sm:right-7 sm:bottom-7"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-30"
      />
      <MessageCircle className="relative h-6 w-6 fill-white/15" />
    </a>
  );
}
