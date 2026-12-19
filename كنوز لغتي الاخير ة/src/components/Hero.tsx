"use client";

import { motion } from "framer-motion";
import { useKanz } from "@/components/KanzContext";
import { Gem, Logo } from "@/components/brand";
import { TreasureChest3D } from "@/components/Scene3D";
import { SCHOOL_DEFAULT, TAGLINE } from "@/lib/content";

const STATS = [
  { n: "٤", l: "مبادرات معرفيّة" },
  { n: "٤", l: "أنشطة تفاعلية" },
  { n: "∞", l: "جوهرة تُجمع" },
  { n: "٣د", l: "رسومات مجسّمة" },
];

export default function Hero() {
  const { gems } = useKanz();

  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img
          src="images/hero.jpg"
          alt="غرفة صف للطفولة المبكرة فيها صندوق كنز وجواهر ملوّنة"
          className="h-full w-full object-cover object-[40%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-sand via-sand/85 to-sand/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-sand via-sand/10 to-sand/55" />
      </div>

      {/* جواهر زخرفية */}
      <motion.div
        className="absolute left-[8%] top-[22%] hidden opacity-90 md:block"
        animate={{ y: [0, -16, 0], rotate: [0, 12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <Gem size={54} hue="#178F92" />
      </motion.div>
      <motion.div
        className="absolute bottom-[26%] left-[20%] hidden opacity-80 md:block"
        animate={{ y: [0, 14, 0], rotate: [0, -14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
      >
        <Gem size={38} hue="#E2624B" />
      </motion.div>

      <div className="mx-auto grid min-h-[78svh] max-w-[1440px] items-center gap-8 px-4 pb-28 pt-14 sm:px-6 md:pb-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)] lg:pt-20">
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border-2 border-palm/35 bg-sand/85 px-4 py-2 font-display text-[13px] font-bold text-palm-dark backdrop-blur sm:text-sm"
          >
            <span className="h-2.5 w-2.5 rotate-45 bg-palm" />
            {SCHOOL_DEFAULT}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="mt-5 text-[clamp(3rem,11vw,7.5rem)] font-extrabold leading-[0.95] tracking-tight text-ink"
          >
            كُنوزُ <span className="text-palm">لُغتي</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="mt-4 font-script text-[clamp(1.25rem,3.2vw,2rem)] leading-relaxed text-ink-soft"
          >
            «{TAGLINE}»
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-4 max-w-xl text-base leading-loose text-ink-soft sm:text-lg"
          >
            منصّة إنتاج معرفي لتعليم اللغة العربية في الطفولة المبكرة: أنشطة مسموعة، جواهر تُجمع، ونسخ
            مستقلة تُنشأ لكل مبادرة — لكل مدرسة ومعلّمة وطالبة رابطها الخاص.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#activities"
              onClick={undefined}
              className="group inline-flex items-center gap-2 rounded-full bg-palm px-6 py-3.5 font-display text-base font-bold text-sand shadow-[0_5px_0_var(--color-palm-dark)] transition hover:-translate-y-0.5 hover:shadow-[0_7px_0_var(--color-palm-dark)] active:translate-y-1 active:shadow-[0_2px_0_var(--color-palm-dark)]"
            >
              ابدأ رحلة الكنز
              <span className="transition-transform group-hover:-translate-x-1">←</span>
            </a>
            <a
              href="#factory"
              onClick={undefined}
              className="inline-flex items-center gap-2 rounded-full border-[3px] border-gold bg-gold/15 px-6 py-3 font-display text-base font-bold text-ink transition hover:bg-gold/30"
            >
              <Logo size={22} />
              أنشئ نسختك
            </a>
          </motion.div>

          <div className="mt-9 flex flex-wrap gap-6">
            {STATS.map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.09 }}
                className="flex items-baseline gap-2"
              >
                <span className="font-display text-3xl font-extrabold text-gold">{s.n}</span>
                <span className="text-sm font-bold text-ink-soft">{s.l}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* بطاقة الجوهر — تخترق الحدّ السفلي للبطل */}
        <motion.aside
          initial={{ opacity: 0, y: 40, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: -1.2 }}
          transition={{ duration: 0.8, delay: 0.35, type: "spring", stiffness: 90, damping: 14 }}
          className="torn paper relative hidden p-7 shadow-[0_26px_50px_-24px_rgba(46,32,19,0.7)] lg:block"
        >
          <span className="tape" aria-hidden="true" />
          <div className="flex items-center justify-between">
            <span className="font-display text-xs font-bold tracking-[0.3em] text-palm">بطاقة الجوهر</span>
            <Gem size={40} />
          </div>
          <p className="mt-4 font-display text-2xl font-extrabold leading-snug text-ink">
            كل مهارة تُنجَز = جوهرة تُوضع في الخزانة
          </p>
          <div className="dot-rule my-4" />
          <dl className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between gap-3">
              <dt className="text-ink-soft">المدرسة</dt>
              <dd className="text-right font-bold text-ink">{SCHOOL_DEFAULT}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-ink-soft">جواهرك اليوم</dt>
              <dd className="flex items-center gap-1.5 font-display text-lg font-extrabold text-gold">
                <Gem size={16} /> {gems}
              </dd>
            </div>
          </dl>
          <p className="mt-4 rounded-xl bg-palm/10 p-3 text-[13px] leading-relaxed text-palm-dark">
            كل الأنشطة بصرية وبلا صوت — دقيقة واحدة تكفي للنشاط الواحد.
          </p>
          <div className="mt-3 border-t-2 border-dashed border-ink/15 pt-3">
            <span className="font-display text-[11px] font-extrabold tracking-[0.28em] text-ink-soft">
              صندوق الكنز ثلاثي الأبعاد
            </span>
            <TreasureChest3D size={200} gems={gems} />
          </div>
        </motion.aside>
      </div>

      {/* حدّ سفلي مزخرف */}
      <div className="dot-rule absolute bottom-6 left-0 right-0 opacity-70" aria-hidden="true" />
    </section>
  );
}

