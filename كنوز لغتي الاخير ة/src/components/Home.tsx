"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import Initiatives from "@/components/Initiatives";
import Activities from "@/components/Activities";
import Factory from "@/components/Factory";
import Info from "@/components/Info";
import KanzRail from "@/components/KanzRail";
import { GemOrbit, TreasureChest3D, TiltCard } from "@/components/Scene3D";
import { SectionHeading, Gem } from "@/components/brand";
import { useKanz } from "@/components/KanzContext";
import { INITIATIVES, initiativeBySlug } from "@/lib/content";

export default function Home() {
  const [slug, setSlug] = useState(INITIATIVES[0].slug);
  const initiative = initiativeBySlug(slug);
  const { gems } = useKanz();

  return (
    <>
      <Hero />

      {/* ————— شريط متحرك: مبادئ المنصة ————— */}
      <div className="no-print relative overflow-hidden border-y-2 border-dashed border-ink/20 bg-palm-dark py-2.5">
        <motion.div
          className="flex w-max gap-8 whitespace-nowrap"
          animate={{ x: ["-8%", "8%"] }}
          transition={{ repeat: Infinity, repeatType: "reverse", duration: 26, ease: "linear" }}
        >
          {[
            "لا صوت — أنشطة بصرية بالكامل",
            "تسجيل الطالب واختيار الصف",
            "نسخ مستقلة لكل مبادرة",
            "رسومات ثلاثية الأبعاد تفاعلية",
            "شهادة قابلة للطباعة",
            "جواهر تُحفظ في السجل",
          ].map((t, i) => (
            <span key={i} className="flex items-center gap-2 font-display text-sm font-bold text-gold-light">
              <Gem size={14} /> {t}
            </span>
          ))}
        </motion.div>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="grid gap-8 xl:grid-cols-[290px_minmax(0,1fr)]">
          <KanzRail />
          <main className="min-w-0">
            <Initiatives activeSlug={slug} onSelect={(s) => setSlug(s)} />
            <div className="dot-rule" aria-hidden="true" />
            <Activities initiative={initiative} showChest />
            <div className="dot-rule" aria-hidden="true" />

            {/* ————— قسم الرسومات ثلاثية الأبعاد ————— */}
            <section id="space" className="scroll-mt-24 py-14 sm:py-20">
              <SectionHeading
                kicker="فضاء ثلاثي الأبعاد"
                title={
                  <>
                    صندوق كنز <span className="text-palm">يفتح بيدكِ</span> وجواهر تدور في الفضاء
                  </>
                }
                sub="حرّكي المؤشر فوق الصندوق ليدور معكِ، واضطي عليه ليُفتح الغطاء وتتطاير الجواهر. في المدار، مرّري المؤشر فوق كل جوهرة لترفعها وترى اسم المهارة."
              />

              <div className="mt-8 grid items-center gap-8 lg:grid-cols-2">
                <div className="torn paper relative overflow-hidden p-6 shadow-[0_22px_46px_-28px_rgba(46,32,19,0.8)]">
                  <span className="tape" aria-hidden="true" />
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-extrabold tracking-[0.28em] text-palm">
                      الصندوق التفاعلي
                    </span>
                    <span className="rounded-full bg-gold/20 px-3 py-1 font-display text-[11px] font-extrabold text-ink">
                      {gems} جوهرة
                    </span>
                  </div>
                  <TreasureChest3D size={250} gems={gems} />
                  <p className="text-center font-script text-lg text-palm">«افتحي الصندوق… كل جوهرة مهارة»</p>
                </div>

                <div className="torn paper relative p-6 shadow-[0_22px_46px_-28px_rgba(46,32,19,0.8)]">
                  <span className="tape" aria-hidden="true" />
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-extrabold tracking-[0.28em] text-turq">
                      مدار المهارات
                    </span>
                    <span className="rounded-full bg-turq px-3 py-1.5 font-display text-[11px] font-bold text-sand">
                      دوران مستمر
                    </span>
                  </div>
                  <GemOrbit count={7} size={280} />
                </div>
              </div>
            </section>
            <div className="dot-rule" aria-hidden="true" />

            {/* ————— كيف تُصنع النسخة ————— */}
            <section id="steps" className="scroll-mt-24 py-14 sm:py-20">
              <SectionHeading
                kicker="خطوات الإنتاج المعرفي"
                title={
                  <>
                    من فكرتكِ إلى <span className="text-coral">رابط جاهز للإرسال</span>
                  </>
                }
                sub="ثلاث خطوات فقط: تختارين المبادرة، تملئين الصندوق الأول، ثم تنسخين الرابط المناسب للجهة المناسبة."
              />
              <div className="mt-8 grid gap-5 sm:grid-cols-3">
                {[
                  { n: "١", t: "اختاري المبادرة", d: "أربع مبادرات، لكل واحدة حزمة أنشطة كاملة تُنسخ مع كل نسخة.", c: "#0F6B4F" },
                  { n: "٢", t: "املئي الصندوق", d: "اسم المدرسة والمديرة والمعلمة والطالبة واختيار الصف.", c: "#D99A2B" },
                  { n: "٣", t: "انسخي الرابط", d: "رابط تنفيذ للفئة المستهدفة، ورابط تعدير خاص يبقى عندكِ وحده.", c: "#178F92" },
                ].map((s, i) => (
                  <TiltCard key={s.n} intensity={12}>
                    <motion.div
                      initial={{ opacity: 0, y: 22 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      className="torn paper h-full p-6 shadow-[0_18px_36px_-24px_rgba(46,32,19,0.7)]"
                    >
                      <span
                        className="grid h-12 w-12 place-items-center rounded-2xl font-display text-2xl font-extrabold text-sand"
                        style={{ background: s.c, transform: "rotate(-6deg)" }}
                      >
                        {s.n}
                      </span>
                      <h3 className="mt-4 font-display text-xl font-extrabold text-ink">{s.t}</h3>
                      <div className="dot-rule my-3" />
                      <p className="text-sm leading-relaxed text-ink-soft">{s.d}</p>
                    </motion.div>
                  </TiltCard>
                ))}
              </div>
            </section>
            <div className="dot-rule" aria-hidden="true" />

            <Factory />
            <div className="dot-rule" aria-hidden="true" />
            <Info />
          </main>
        </div>
      </div>
    </>
  );
}
