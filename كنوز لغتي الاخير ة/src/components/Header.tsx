"use client";

import { useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { useKanz } from "@/components/KanzContext";
import { Gem, Logo } from "@/components/brand";

const LINKS = [
  { href: "#initiatives", label: "المبادرات" },
  { href: "#activities", label: "الكنوز التفاعلية" },
  { href: "#space", label: "ثلاثي الأبعاد" },
  { href: "#factory", label: "صناعة نسخة" },
  { href: "#about", label: "عن المنصة" },
];

export default function Header() {
  const { gems } = useKanz();
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 });

  return (
    <header className="no-print sticky top-0 z-50 border-b-2 border-dashed border-ink/15 bg-sand/92 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center gap-3 px-4 sm:px-6">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
            <Logo size={40} />
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="font-display text-xl font-extrabold text-ink sm:text-2xl">كُنوزُ لُغتي</span>
            <span className="font-script text-[13px] text-palm">كنزٌ لكل مهارة</span>
          </span>
        </a>

        <nav className="mr-auto hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 font-display text-[15px] font-bold text-ink-soft transition hover:bg-palm/10 hover:text-palm-dark"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="mr-auto flex items-center gap-2 lg:mr-4">
          <div className="flex shrink-0 items-center gap-1.5 rounded-full border-2 border-gold/50 bg-gold/15 px-3 py-1.5">
            <Gem size={18} />
            <motion.span
              key={gems}
              initial={{ scale: 1.4 }}
              animate={{ scale: 1 }}
              className="font-display text-sm font-extrabold text-ink tabular-nums"
            >
              {gems}
            </motion.span>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="القائمة"
            aria-expanded={open}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink/20 bg-sand-2 lg:hidden"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <motion.div
        className="absolute inset-x-0 bottom-0 h-[5px] origin-right bg-gradient-to-l from-gold via-gold-light to-turq"
        style={{ scaleX: bar }}
        aria-hidden="true"
      />

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-dashed border-ink/15 bg-sand lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 font-display text-base font-bold text-ink hover:bg-palm/10"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
