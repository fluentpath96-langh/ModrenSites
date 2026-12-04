import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { PageLoader } from "@/components/ui/PageLoader";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { BRAND } from "@/lib/brand";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://modernsites.pk"),
  title: {
    default: "ModernSites | Premium Website Design & Development in Lahore",
    template: "%s | ModernSites",
  },
  manifest: "/manifest.json",
  description:
    "Ultra-modern, custom-engineered websites for real estate, clinics, hospitals, restaurants, e-commerce, and corporate businesses. Founded by Hassan Raza in Lahore, Pakistan.",
  keywords: [
    "web design agency Lahore",
    "custom website development Pakistan",
    "Next.js agency",
    "real estate website",
    "clinic website",
    "hospital website",
    "ModernSites",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://modernsites.pk",
    siteName: BRAND.name,
    title: "ModernSites — Websites That Look Like the Future.",
    description:
      "Bespoke, ultra-fast websites for real estate, clinics, hospitals, restaurants, e-commerce, and corporate brands.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ModernSites — Websites That Look Like the Future.",
    description:
      "Bespoke, ultra-fast websites engineered in Lahore for brands that refuse to look ordinary.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: BRAND.name,
  description:
    "Custom web design and development agency building ultra-fast websites for real estate, clinics, hospitals, restaurants, e-commerce, and corporate businesses.",
  founder: {
    "@type": "Person",
    name: BRAND.founder,
  },
  telephone: BRAND.phoneIntl,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ghazi Road, Punjab Cooperative Society",
    addressLocality: "Lahore",
    addressCountry: "PK",
  },
  url: "https://modernsites.pk",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#07070A] text-[#F8FAFC]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll />
        <PageLoader />
        <CustomCursor />
        <AmbientBackground />
        {children}
      </body>
    </html>
  );
}
