"use client";

import { motion } from "framer-motion";
import { useKanz } from "@/components/KanzContext";
import { Gem } from "@/components/brand";
import { INITIATIVES } from "@/lib/content";

const QUICK = [
  { href: "#initiatives", label: "المبادرات الأربع" },
  { href: "#activities", label: "خريطة الكنز · ٤ أنشطة" },
  { href: "#space", label: "فضاء ثلاثي الأبعاد" },
  { href: "#factory", label: "مصنع النسخ" },
  { href: "#about", label: "عن المنصة" },
];

/** خزانة الكنوز: شريط جانبي لاصق (يمين الشاشة في RTL) */
export default function KanzRail() {
  const { gems } = useKanz();

  return (
    <aside className="no-print hidden xl:block">
      <div className="sticky top-[88px] space-y-4">
        {/* الخزانة */}
        <div className="torn paper relative p-5 shadow-[0_18px_36px_-24px_rgba(46,32,19,0.75)]">
          <span className="tape" aria-hidden="true" />
          <div className="flex items-center justify-between">
            <span className="font-display text-xs font-extrabold tracking-[0.3em] text-palm">خزانة الكنوز</span>
            <motion.div animate={{ rotate: [0, -6, 6, 0] }} transition={{ repeat: Infinity, duration: 4 }}>
              <Gem size={26} />
            </motion.div>
          </div>

          <div className="mt-3 flex items-end gap-2">
            <span className="font-display text-5xl font-extrabold leading-none text-ink tabular-nums">{gems}</span>
            <span className="pb-1.5 text-sm font-bold text-ink-soft">جوهرة</span>
          </div>

          <div className="mt-3 h-3.5 w-full overflow-hidden rounded-full border-2 border-ink/15 bg-sand-3">
            <motion.div
              className="shine h-full rounded-full bg-gradient-to-l from-gold to-gold-light"
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(100, (gems / 50) * 100)}%` }}
              transition={{ type: "spring", stiffness: 55, damping: 15 }}
            />
          </div>
          <p className="mt-2 text-[11px] font-bold text-ink-soft">الهدف اليومي ٥٠ · تُحفظ على جهازك</p>

        </div>

        {/* روابط سريعة */}
        <nav className="rounded-3xl border-2 border-ink/12 bg-sand-2/70 p-4">
          <span className="font-display text-[11px] font-extrabold tracking-[0.28em] text-ink-soft">تنقّل سريع</span>
          <ul className="mt-2 space-y-1">
            {QUICK.map((q) => (
              <li key={q.href}>
                <a
                  href={q.href}
                  onClick={() => undefined}
                  className="flex items-center gap-2 rounded-lg px-2 py-2 font-display text-sm font-bold text-ink transition hover:bg-palm/10 hover:text-palm-dark"
                >
                  <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
                  {q.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* المبادرات كنقاط */}
        <div className="rounded-3xl border-2 border-ink/12 bg-sand-2/70 p-4">
          <span className="font-display text-[11px] font-extrabold tracking-[0.28em] text-ink-soft">مبادراتي</span>
          <ul className="mt-2.5 space-y-2.5">
            {INITIATIVES.map((i) => (
              <li key={i.slug} className="flex items-center gap-2.5">
                <span className="h-3 w-3 rotate-45 rounded-[2px]" style={{ background: i.color }} />
                <span className="font-display text-sm font-bold text-ink">{i.name}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border-[3px] border-dashed border-gold/50 bg-gold/10 p-4">
          <p className="text-[12.5px] leading-relaxed text-ink-soft">
            <b className="font-display text-ink">تذكّر:</b> كل نسخة تُنشأ بروابطها ولا تتقاطع مع غيرها —
            خزانة الكنوز الخاصة بكِ وحدكِ.
          </p>
        </div>
      </div>
    </aside>
  );
}
