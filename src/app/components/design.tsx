import { Link } from "react-router";
import type { ReactNode } from "react";

/* ------------------------------------------------------------------ */
/*  Shared building blocks for the modern agency-style redesign.       */
/*  Presentation only — all copy is passed in from each page so no     */
/*  factual text lives (or can be lost) here.                          */
/* ------------------------------------------------------------------ */

/** Small uppercase accent label that sits above a heading. */
export function Eyebrow({
  children,
  color = "#A67C52",
  center = false,
  light = false,
}: {
  children: ReactNode;
  color?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <p
      className={`flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.22em] mb-4 ${
        center ? "justify-center text-center" : ""
      }`}
      style={{ color: light ? "#F1E7CE" : color }}
    >
      <span
        aria-hidden
        className="inline-block h-[2px] w-8 rounded-full"
        style={{ backgroundColor: light ? "#F1E7CE" : color }}
      />
      {children}
      {center && (
        <span
          aria-hidden
          className="inline-block h-[2px] w-8 rounded-full"
          style={{ backgroundColor: light ? "#F1E7CE" : color }}
        />
      )}
    </p>
  );
}

/** Section heading block: eyebrow + big display title + optional lead. */
export function SectionHead({
  eyebrow,
  title,
  lead,
  center = true,
  eyebrowColor,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: string;
  center?: boolean;
  eyebrowColor?: string;
}) {
  return (
    <div className={`mb-12 ${center ? "text-center mx-auto max-w-3xl" : "max-w-3xl"}`}>
      {eyebrow && (
        <Eyebrow center={center} color={eyebrowColor}>
          {eyebrow}
        </Eyebrow>
      )}
      <h2 className="text-3xl md:text-5xl font-bold text-[#4E6327] leading-[1.12] tracking-tight mb-4">
        {title}
      </h2>
      {lead && <p className="text-lg text-gray-600 leading-relaxed">{lead}</p>}
    </div>
  );
}

/** Modern inner-page hero: animated brand gradient, decorative shapes,
 *  oversized display headline and an eyebrow label. */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#6FA83C] via-[#2FB3A3] to-[#42581F] animated-gradient text-white">
      {/* decorative pattern + floating shapes */}
      <div aria-hidden className="pattern-dots absolute inset-0 opacity-60" />
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-float absolute -top-12 right-[8%] h-44 w-44 rounded-full bg-[#F5A623]/25 blur-2xl" />
        <div className="animate-float-slow absolute bottom-0 left-[4%] h-32 w-32 rounded-full bg-white/15 blur-2xl" />
        <div
          className="animate-float absolute top-1/2 right-[30%] h-16 w-16 rounded-full bg-[#EF7D5C]/25 blur-xl"
          style={{ animationDelay: "1.4s" }}
        />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24 text-center">
        {eyebrow && <Eyebrow center light>{eyebrow}</Eyebrow>}
        <h1 className="hero-text-in text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight mb-5">
          {title}
        </h1>
        {subtitle && (
          <p className="hero-text-in hero-text-in-d1 text-lg md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}
        {children}
      </div>
      {/* soft wave into the page body */}
      <svg
        aria-hidden
        className="relative block w-full text-[#F7F4EC] -mb-px"
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        style={{ height: "42px" }}
      >
        <path
          d="M0,56 L0,28 C240,52 480,4 720,14 C960,24 1200,50 1440,22 L1440,56 Z"
          fill="currentColor"
        />
      </svg>
    </section>
  );
}

/** Big gradient call-to-action band used at the foot of inner pages. */
export function CTABand({
  title,
  text,
  primaryLabel,
  primaryTo,
  secondaryLabel,
  secondaryTo,
}: {
  title: string;
  text?: string;
  primaryLabel: string;
  primaryTo: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#6FA83C] via-[#2FB3A3] to-[#4E6327] animated-gradient text-white py-16 md:py-20">
      <div aria-hidden className="pattern-dots absolute inset-0 opacity-50" />
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-float absolute top-4 left-[10%] h-24 w-24 rounded-full bg-[#F5A623]/25 blur-2xl" />
        <div className="animate-float-slow absolute bottom-2 right-[12%] h-28 w-28 rounded-full bg-white/15 blur-2xl" />
      </div>
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-5xl font-bold leading-[1.12] tracking-tight mb-5">{title}</h2>
        {text && <p className="text-lg md:text-xl text-white/90 mb-9 max-w-3xl mx-auto leading-relaxed">{text}</p>}
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to={primaryTo}
            className="bg-white text-[#4E6327] px-9 py-4 rounded-full font-bold text-base md:text-lg shadow-xl transition-all hover:scale-105 hover:shadow-2xl"
          >
            {primaryLabel}
          </Link>
          {secondaryLabel && secondaryTo && (
            <Link
              to={secondaryTo}
              className="border-2 border-white text-white px-9 py-4 rounded-full font-bold text-base md:text-lg transition-all hover:bg-white hover:text-[#4E6327] hover:scale-105"
            >
              {secondaryLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
