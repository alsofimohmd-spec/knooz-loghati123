"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useKanz } from "@/components/KanzContext";
import { Gem, IconCheck, Logo, SectionHeading } from "@/components/brand";
import { FAQ, SCHOOL_DEFAULT, TAGLINE } from "@/lib/content";

const PILLARS = [
  { t: "بصري قبل كل شيء", d: "كل كلمة مكتوبة بخط كبير، وكل خطوة مرئية — بلا صوت ولا تشتيت، فيركّز الطفل على الشكل والحروف." },
  { t: "دقيقة واحدة", d: "أنشطة قصيرة تُنجز في جلسة واحدة، بلا تسجيل دخول ولا كلمات مرور." },
  { t: "جواهر تُحفَظ", d: "التقدّم يُحفظ على الجهاز نفسه، فلا يضيع عند تغيير الصفحة أو إغلاق المتصفح." },
  { t: "نسخ معزولة", d: "لكل مبادرة نسخة تحمل هوية مدرستكِ وفريقكِ وطالبتِكِ بروابطها الخاصة." },
];

export default function Info() {
  const { gems, celebrate } = useKanz();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <section id="about" className="scroll-mt-24 py-14 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="torn overflow-hidden shadow-[0_24px_50px_-28px_rgba(46,32,19,0.8)]">
              <img
                src="images/teacher.jpg"
                alt="معلمة تقرأ كتاباً مع أطفال في روضة"
                className="h-[340px] w-full object-cover sm:h-[420px]"
              />
            </div>
            <div className="torn paper absolute -bottom-7 left-4 w-[min(300px,80%)] p-4 shadow-[0_18px_36px_-22px_rgba(46,32,19,0.7)] sm:left-8">
              <span className="tape" aria-hidden="true" />
              <p className="font-display text-sm font-extrabold text-palm">{SCHOOL_DEFAULT}</p>
              <p className="mt-1 font-script text-lg text-ink">«{TAGLINE}»</p>
              <div className="dot-rule my-3" />
              <button
                onClick={() => {
                  celebrate("شاركة في الكنوز!", 2);
                  
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gold px-4 py-2.5 font-display text-sm font-extrabold text-ink transition hover:bg-gold-light"
              >
                <Gem size={16} /> اجمعي جوهرة الآن
              </button>
            </div>
          </motion.div>

          <div>
            <SectionHeading
              kicker="عن المنصة"
              title={
                <>
                  صُمِّمت <span className="text-palm">لمعلّمات</span> الطفولة المبكرة في المملكة
                </>
              }
              sub="منصّة تُنتَج معرفتها داخل المدرسة لا خارجها: تختارين المبادرة، تملئين بطاقة الفريق، فتخرج نسخة جاهزة للإرسال — بلغة عربية، وواجهة ملوّنة، وخطوات واضحة يرى الطفل أثرها في الجواهر."
            />
            <ul className="mt-7 grid gap-4 sm:grid-cols-2">
              {PILLARS.map((p, i) => (
                <motion.li
                  key={p.t}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="rounded-2xl border-2 border-ink/12 bg-sand-2/60 p-4 transition hover:border-palm/45 hover:bg-palm/5"
                >
                  <span className="flex items-center gap-2 font-display text-base font-extrabold text-ink">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-palm text-sand">
                      <IconCheck size={13} />
                    </span>
                    {p.t}
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.d}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ————— الأسئلة الشائعة ————— */}
      <section className="py-10 sm:py-14">
        <SectionHeading
          kicker="أسئلة شائعة"
          title={<>كل ما تودّين معرفته <span className="text-gold">قبل البدء</span></>}
        />
        <div className="mt-7 space-y-3">
          {FAQ.map((f, i) => {
            const on = open === i;
            return (
              <div
                key={f.q}
                className={`overflow-hidden rounded-2xl border-[3px] transition ${
                  on ? "border-palm bg-palm/6" : "border-ink/12 bg-sand-2/50 hover:border-ink/25"
                }`}
              >
                <button
                  onClick={() => {
                    setOpen(on ? null : i);
                    
                    
                  }}
                  aria-expanded={on}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-right"
                >
                  <span className="font-display text-base font-extrabold text-ink sm:text-lg">{f.q}</span>
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full font-display text-xl font-extrabold transition ${
                      on ? "rotate-45 bg-palm text-sand" : "bg-ink/10 text-ink"
                    }`}
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                    >
                      <p className="px-5 pb-5 text-[15px] leading-loose text-ink-soft">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* ————— تذييل ————— */}
      <footer className="no-print mt-10 rounded-t-[36px] border-t-4 border-dashed border-ink/20 bg-palm-dark px-4 py-12 text-sand sm:px-8">
        <div className="mx-auto grid max-w-[1440px] gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <div className="flex items-center gap-3">
              <Logo size={44} />
              <div>
                <p className="font-display text-2xl font-extrabold">كُنوزُ لُغتي</p>
                <p className="font-script text-sm text-gold-light">{TAGLINE}</p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-loose text-sand/75">
              منصّة إنتاج معرفي للطفولة المبكرة: مبادرات، أنشطة مسموعة، وجواهر تُجمع — مع نسخ مستقلة
              لكل مدرسة ومعلمة وطالبة.
            </p>
          </div>

          <div>
            <p className="font-display text-sm font-extrabold tracking-[0.28em] text-gold-light">الأقسام</p>
            <ul className="mt-3 space-y-2 text-sm text-sand/80">
              {[
                ["#initiatives", "المبادرات"],
                ["#activities", "خريطة الكنوز"],
                ["#factory", "مصنع النسخ"],
                ["#about", "عن المنصة"],
              ].map(([h, l]) => (
                <li key={h}>
                  <a href={h} className="transition hover:text-gold-light">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-extrabold tracking-[0.28em] text-gold-light">المدرسة</p>
            <p className="mt-3 text-sm leading-relaxed text-sand/80">{SCHOOL_DEFAULT}</p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-sand/25 px-3 py-1.5 text-[11px] font-bold text-sand/70">
              <Gem size={14} /> جواهرك: {gems}
            </p>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-[1440px] border-t border-dashed border-sand/25 pt-5 text-center text-xs text-sand/55">
          © {new Date().getFullYear()} كُنوزُ لُغتي — صُنع بعناية لمعلّمات وطفلات المملكة العربية السعودية.
        </div>
      </footer>
    </>
  );
}
