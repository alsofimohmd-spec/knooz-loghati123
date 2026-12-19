"use client";

import { motion } from "framer-motion";
import { useKanz } from "@/components/KanzContext";
import { INITIATIVES } from "@/lib/content";

const NUMS = ["١", "٢", "٣", "٤"];

export default function Initiatives({
  onSelect,
  activeSlug,
}: {
  onSelect?: (slug: string) => void;
  activeSlug?: string;
}) {
  

  return (
    <section id="initiatives" className="scroll-mt-24 py-14 sm:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.35em] text-palm">
            <span className="h-2 w-2 rotate-45 bg-gold" />
            المبادرات
          </span>
          <h2 className="mt-3 text-[clamp(1.9rem,4.6vw,3.4rem)] font-extrabold leading-[1.15] text-ink">
            لكل مبادرة <span className="text-palm">حُرُمها الخاص</span> من النسخ
          </h2>
          <div className="dot-rule mt-4 w-40" />
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            تختارين المبادرة، ثم تُنشئين لها نسخة تحمل اسم مدرستكِ ومديرتِكِ ومعلمتكِ وطالبتِكِ — وتنفصل
            تماماً عن أي نسخة أخرى في الروابط والبيانات والتقدّم.
          </p>
        </div>
        <a
          href="#factory"
          className="rounded-full border-[3px] border-ink/25 px-5 py-2.5 font-display font-bold text-ink transition hover:border-gold hover:bg-gold/15"
        >
          انتقلي إلى مصنع النسخ ←
        </a>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {INITIATIVES.map((it, i) => (
          <motion.a
            key={it.slug}
            href="#activities"
            onClick={() => {
              
              
              onSelect?.(it.slug);
            }}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            whileHover={{ y: -8, rotate: i % 2 ? 0.8 : -0.8 }}
            className={`torn paper group relative flex flex-col p-6 shadow-[0_16px_34px_-22px_rgba(46,32,19,0.7)] ${
              activeSlug === it.slug ? "outline outline-[4px] outline-offset-4 outline-gold" : ""
            }`}
          >
            <span className="tape" aria-hidden="true" />
            {activeSlug === it.slug && (
              <span className="absolute -top-3 end-4 z-10 rounded-full bg-gold px-3 py-1 font-display text-[11px] font-extrabold text-ink">
                مُفعّلة الآن
              </span>
            )}
            <span
              className="grid h-12 w-12 place-items-center rounded-2xl font-display text-2xl font-extrabold text-sand shadow-[0_4px_0_rgba(46,32,19,0.28)]"
              style={{ background: it.color, transform: "rotate(-6deg)" }}
            >
              {NUMS[i]}
            </span>
            <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight text-ink">{it.name}</h3>
            <p className="mt-1 font-script text-[15px] text-palm">{it.tagline}</p>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{it.desc}</p>
            <div className="dot-rule my-4 opacity-70" />
            <ul className="flex flex-wrap gap-1.5">
              {it.skills.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-ink/20 bg-sand-2 px-2.5 py-1 text-[11px] font-bold text-ink-soft"
                >
                  {s}
                </li>
              ))}
            </ul>
            <span
              className="mt-4 inline-flex items-center gap-1.5 font-display text-sm font-extrabold transition group-hover:gap-3"
              style={{ color: it.color }}
            >
              فعّلي أنشطتها + أنشئي نسخة
              <span>←</span>
            </span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
