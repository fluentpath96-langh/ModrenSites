import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  asLink?: boolean;
  priority?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: "h-7 w-auto sm:h-8",
  md: "h-8 w-auto sm:h-10",
  lg: "h-11 w-auto sm:h-14",
};

export function Logo({
  size = "md",
  asLink = true,
  priority = false,
  className = "",
}: LogoProps) {
  const image = (
    <Image
      src="/logo.png"
      alt="ModernSites logo"
      width={713}
      height={188}
      priority={priority}
      className={`object-contain select-none transition-all duration-300 group-hover:scale-[1.04] group-hover:drop-shadow-[0_0_16px_rgba(34,211,238,0.45)] ${sizeClasses[size]} ${className}`}
    />
  );

  if (!asLink) {
    return <span className="group inline-flex items-center">{image}</span>;
  }

  return (
    <Link
      href="/"
      aria-label="ModernSites Home"
      className="group inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70"
    >
      {image}
    </Link>
  );
}
