import React from "react";

/* ————— شعار المنصة: صندوق كنز بجوهرة (SVG مرسوم يدويًا) ————— */
export function Logo({ size = 44, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} role="img" aria-label="شعار كنوز لغتي">
      <defs>
        <linearGradient id="kz-gem" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0C05A" />
          <stop offset="55%" stopColor="#D99A2B" />
          <stop offset="100%" stopColor="#B4741A" />
        </linearGradient>
        <linearGradient id="kz-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0F6B4F" />
          <stop offset="100%" stopColor="#0A4A38" />
        </linearGradient>
      </defs>
      {/* جوهرة علوية */}
      <path d="M32 2 L42 12 L32 24 L22 12 Z" fill="url(#kz-gem)" stroke="#2E2013" strokeWidth="2" strokeLinejoin="round" />
      <path d="M22 12 H42 M32 2 L27 12 L32 24 M32 2 L37 12 L32 24" stroke="#2E2013" strokeWidth="1.4" fill="none" opacity="0.65" />
      {/* غطاء الصندوق */}
      <path d="M7 34 C7 20, 57 20, 57 34 Z" fill="url(#kz-wood)" stroke="#2E2013" strokeWidth="2.4" strokeLinejoin="round" />
      {/* الجسم */}
      <rect x="7" y="33" width="50" height="24" rx="5" fill="url(#kz-wood)" stroke="#2E2013" strokeWidth="2.4" />
      {/* الشريط النحاسي */}
      <rect x="27.5" y="20" width="9" height="37" rx="2.5" fill="url(#kz-gem)" stroke="#2E2013" strokeWidth="2" />
      {/* القفل */}
      <circle cx="32" cy="43" r="5" fill="#FAF3E7" stroke="#2E2013" strokeWidth="2" />
      <path d="M32 41 v4" stroke="#2E2013" strokeWidth="2" strokeLinecap="round" />
      {/* نقاط زخرفية */}
      <circle cx="15" cy="45" r="1.8" fill="#F0C05A" />
      <circle cx="49" cy="45" r="1.8" fill="#F0C05A" />
    </svg>
  );
}

/* ————— الجوهرة ————— */
export function Gem({ size = 40, hue = "#D99A2B", className = "" }: { size?: number; hue?: string; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} className={className} aria-hidden="true">
      <path
        d="M14 6 H34 L44 19 L24 44 L4 19 Z"
        fill={hue}
        stroke="#2E2013"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M4 19 H44 M14 6 L19 19 L24 44 M34 6 L29 19 L24 44"
        stroke="#2E2013"
        strokeWidth="1.4"
        fill="none"
        opacity="0.55"
      />
      <path d="M17 9 L21 16" stroke="#FFF6E3" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
    </svg>
  );
}

/* ————— أيقونات مرسومة ————— */
type IconProps = { size?: number; className?: string };

export const IconCopy = ({ size = 18, className = "" }: IconProps) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="9" y="9" width="12" height="12" rx="2.5" />
    <path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5" />
  </svg>
);

export const IconCheck = ({ size = 18, className = "" }: IconProps) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M4 12.5 9.5 18 20 6.5" />
  </svg>
);

export const IconLink = ({ size = 18, className = "" }: IconProps) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden="true">
    <path d="M10 13.5a4 4 0 0 0 5.7.3l2.6-2.6a4 4 0 0 0-5.7-5.7L11.4 7" />
    <path d="M14 10.5a4 4 0 0 0-5.7-.3L5.7 12.8a4 4 0 0 0 5.7 5.7L12.6 17" />
  </svg>
);

export const IconSpark = ({ size = 18, className = "" }: IconProps) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 1.5 14.2 8.8 21.5 11 14.2 13.2 12 20.5 9.8 13.2 2.5 11 9.8 8.8Z" />
  </svg>
);

export const IconPrinter = ({ size = 18, className = "" }: IconProps) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M7 9V3h10v6" />
    <rect x="3" y="9" width="18" height="8" rx="2" />
    <path d="M7 15h10v6H7z" />
  </svg>
);

/* ————— عناوين الأقسام ————— */
export function SectionHeading({
  kicker,
  title,
  sub,
  align = "start",
}: {
  kicker: string;
  title: React.ReactNode;
  sub?: string;
  align?: "start" | "center";
}) {
  return (
    <header className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <span className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.35em] text-palm">
        <span className="h-2 w-2 rotate-45 bg-gold" />
        {kicker}
      </span>
      <h2 className="mt-3 text-[clamp(1.9rem,4.6vw,3.4rem)] font-extrabold leading-[1.15] text-ink">
        {title}
      </h2>
      <div className="dot-rule mt-4 w-40" />
      {sub && <p className="mt-4 text-lg leading-relaxed text-ink-soft">{sub}</p>}
    </header>
  );
}

/* ————— بطاقة ورقية مقصوصة ————— */
export function PaperCard({
  children,
  className = "",
  rotate = 0,
  tape = false,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  rotate?: number;
  tape?: boolean;
  as?: React.ElementType;
}) {
  return (
    <Tag
      className={`torn paper relative shadow-[0_14px_34px_-18px_rgba(46,32,19,0.55)] ${className}`}
      style={{ transform: rotate ? `rotate(${rotate}deg)` : undefined }}
    >
      {tape && <span className="tape" aria-hidden="true" />}
      {children}
    </Tag>
  );
}
