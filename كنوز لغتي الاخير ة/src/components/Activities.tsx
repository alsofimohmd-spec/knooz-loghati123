"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useKanz } from "@/components/KanzContext";
import { Gem, PaperCard, SectionHeading } from "@/components/brand";
import { TiltCard, TreasureChest3D } from "@/components/Scene3D";
import type { ContentPack, Initiative } from "@/lib/content";

const stripTashkeel = (s: string) => s.replace(/[\u064B-\u0652\u0670\u0640]/g, "");
const shuffle = <T,>(arr: T[]): T[] =>
  [...arr].map((v) => ({ r: Math.random(), v })).sort((a, b) => a.r - b.r).map((o) => o.v);

export type ProgressReport = (activity: string, done: number, total: number) => void;

type TabKey = "listen" | "build" | "match" | "initial";

const TABS: { key: TabKey; num: string; title: string; hint: string; color: string }[] = [
  { key: "listen", num: "١", title: "الحرف الناقص", hint: "اختاري الحرف الذي تبدأ به هذه الكلمة", color: "#0F6B4F" },
  { key: "build", num: "٢", title: "رتّب الحروف", hint: "اضطي على الحروف بالترتيب لبناء الكلمة", color: "#D99A2B" },
  { key: "match", num: "٣", title: "صِل الكلمة بصورتها", hint: "اختاري الكلمة ثم صلّيها بالملصق المناسب", color: "#178F92" },
  { key: "initial", num: "٤", title: "الحرف الأول", hint: "ما الحرف الذي تبدأ به هذه الصورة؟", color: "#E2624B" },
];

export default function Activities({
  heading = true,
  initiative,
  studentName,
  onProgress,
  showChest = false,
}: {
  heading?: boolean;
  initiative: Initiative;
  studentName?: string | null;
  onProgress?: ProgressReport;
  showChest?: boolean;
}) {
  const [tab, setTab] = useState<TabKey>("listen");
  const { gems } = useKanz();
  const active = TABS.find((t) => t.key === tab)!;
  const pack = initiative.pack;

  const report: ProgressReport = (activity, done, total) => onProgress?.(activity, done, total);

  return (
    <section id="activities" className="scroll-mt-24 py-10 sm:py-14">
      {heading && (
        <SectionHeading
          kicker="خريطة الكنز"
          title={
            <>
              أربعة أنشطة… <span className="text-gold">وجواهر لا تنتهي</span>
            </>
          }
          sub={`حزمة أنشطة مبادرة «${initiative.name}» — تُنسخ كلها مع كل نسخة تُنشئينها، وكل الأنشطة بصرية بلا صوت، والجوهرة تهبط في الخزانة عند كل إجابة صحيحة.`}
        />
      )}

      {studentName && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="no-print mb-5 flex flex-wrap items-center gap-2.5 rounded-2xl border-[3px] border-palm/35 bg-palm/8 px-4 py-3"
        >
          <motion.span animate={{ rotate: [0, 8, -8, 0] }} transition={{ repeat: Infinity, duration: 3 }}>
            👧
          </motion.span>
          <p className="font-display text-base font-extrabold text-palm-dark">
            أهلاً {studentName} — جواهرك الآن{" "}
            <span className="text-gold tabular-nums">{gems}</span>
          </p>
        </motion.div>
      )}

      {/* شريط التبويبات */}
      <div className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {TABS.map((t) => {
          const on = t.key === tab;
          return (
            <TiltCard key={t.key} intensity={on ? 6 : 10}>
              <button
                onClick={() => {
                  setTab(t.key);
                }}
                aria-pressed={on}
                className={`flex w-full items-center gap-2.5 rounded-2xl border-[3px] px-4 py-3 font-display text-sm font-extrabold transition sm:text-[15px] ${
                  on
                    ? "border-ink bg-ink text-sand shadow-[0_5px_0_rgba(46,32,19,0.35)]"
                    : "border-ink/20 bg-sand-2 text-ink-soft hover:border-ink/45 hover:text-ink"
                }`}
              >
                <span
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-[13px] font-extrabold text-sand"
                  style={{ background: t.color }}
                >
                  {t.num}
                </span>
                {t.title}
              </button>
            </TiltCard>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="relative min-h-[460px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 26, rotate: -0.8 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, y: -16, rotate: 0.6 }}
              transition={{ duration: 0.34, ease: [0.2, 0.8, 0.2, 1] }}
              className="h-full"
            >
              {tab === "listen" && <MissingLetterPanel pack={pack} onProgress={report} />}
              {tab === "build" && <BuildPanel pack={pack} onProgress={report} />}
              {tab === "match" && <MatchPanel pack={pack} onProgress={report} />}
              {tab === "initial" && <InitialPanel pack={pack} onProgress={report} />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* العمود الجانبي */}
        <aside className="space-y-4">
          {showChest && (
            <div className="torn paper relative p-5 text-center shadow-[0_18px_36px_-24px_rgba(46,32,19,0.75)]">
              <span className="tape" aria-hidden="true" />
              <span className="font-display text-xs font-extrabold tracking-[0.28em] text-palm">
                صندوق الكنز ثلاثي الأبعاد
              </span>
              <p className="mt-1 text-[12px] font-bold text-ink-soft">حرّكي المؤشر ثم اضطي لفتح الصندوق</p>
              <TreasureChest3D size={210} gems={gems} />
            </div>
          )}

          <div className="torn paper overflow-hidden shadow-[0_16px_34px_-20px_rgba(46,32,19,0.6)]">
            <div className="relative h-24">
              <img src="images/gems.jpg" alt="جواهر زجاجية ملوّنة" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-sand via-sand/25 to-transparent" />
            </div>
            <div className="-mt-6 px-5 pb-5">
              <div className="flex items-end gap-2">
                <Gem size={34} />
                <span className="font-display text-4xl font-extrabold leading-none text-ink tabular-nums">{gems}</span>
                <span className="pb-1 text-sm font-bold text-ink-soft">جوهرة</span>
              </div>
              <div className="mt-3 h-3 w-full overflow-hidden rounded-full border-2 border-ink/15 bg-sand-3">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-l from-gold to-gold-light shine"
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, (gems / 50) * 100)}%` }}
                  transition={{ type: "spring", stiffness: 60, damping: 16 }}
                />
              </div>
              <p className="mt-2 text-xs font-bold text-ink-soft">الهدف اليومي: ٥٠ جوهرة</p>
            </div>
          </div>

          <div className="rounded-3xl border-[3px] border-dashed border-palm/40 bg-palm/8 p-5">
            <span className="font-display text-xs font-bold tracking-[0.28em] text-palm">تعليمات المعلمة</span>
            <p className="mt-2 text-sm leading-relaxed text-ink">{active.hint}</p>
          </div>

          <div className="rounded-3xl border-2 border-gold/45 bg-gold/12 p-5">
            <p className="text-sm leading-relaxed text-ink-soft">
              <span className="font-display font-extrabold text-ink">حزمة هذه النسخة:</span> {pack.listen.length} موقف
              استماع · {pack.build.length} كلمة للتركيب · {pack.match.length} ربطاً بالصورة ·{" "}
              {pack.initial.length} سؤال الحرف الأول.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

/* ————————————————— ١: الحرف الناقص (بلا صوت) ————————————————— */

const LETTER_POOL = ["ب","ت","ث","ج","ح","خ","د","ر","س","ش","ص","ض","ط","ع","ف","ق","ل","م","ن","ه","و","ي","ك","أ","ه"];

function MissingLetterPanel({ pack, onProgress }: { pack: ContentPack; onProgress: ProgressReport }) {
  const { celebrate } = useKanz();
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const total = pack.listen.length;
  const finished = idx >= total;
  const item = pack.listen[Math.min(idx, total - 1)];

  const clean = stripTashkeel(item.say);
  const answer = clean[0] ?? "";
  const masked = item.say.replace(/[\u0621-\u064A]/, "؟");

  const options = useMemo(() => {
    const others = LETTER_POOL.filter((l) => l !== answer);
    const a = others[(idx * 3 + 1) % others.length];
    let b = others[(idx * 5 + 7) % others.length];
    if (b === a) b = others[(idx * 5 + 11) % others.length];
    return shuffle([answer, a, b]);
  }, [answer, idx]);

  const choose = (letter: string) => {
    if (picked !== null) return;
    setPicked(letter);
    if (letter === answer) {
      celebrate(pack.praises[Math.floor(Math.random() * pack.praises.length)], 2);
      onProgress("listen", idx + 1, total);
    }
  };

  if (finished) {
    return (
      <PaperCard className="flex h-full flex-col items-center justify-center gap-4 p-10 text-center" tape>
        <Gem size={72} />
        <h3 className="font-display text-3xl font-extrabold text-ink">أكملتِ الحروف الناقصة</h3>
        <p className="max-w-sm text-ink-soft">{total} كلمات عرفتِ حرفها الأول. جاهزة للأنشطة الأخرى؟</p>
        <button
          onClick={() => {
            setIdx(0);
            setPicked(null);
          }}
          className="rounded-full bg-palm px-6 py-3 font-display font-bold text-sand shadow-[0_4px_0_var(--color-palm-dark)]"
        >
          ابدئي من جديد
        </button>
      </PaperCard>
    );
  }

  return (
    <PaperCard className="h-full p-6 sm:p-8" tape>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-display text-xs font-bold tracking-[0.28em] text-palm">النشاط ١</span>
          <h3 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">الحرف الناقص</h3>
        </div>
        <span className="rounded-full bg-ink/8 px-3 py-1 font-display text-sm font-bold text-ink-soft tabular-nums">
          {idx + 1} / {total}
        </span>
      </div>

      <div className="dot-rule my-4" />
      <p className="font-display text-lg font-bold text-ink sm:text-xl">اختاري الحرف الذي تبدأ به هذه الكلمة ✍️</p>

      <div className="mt-4 flex flex-col items-center gap-4">
        <TiltCard intensity={9}>
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="rounded-3xl border-[4px] border-ink/15 bg-sand-2 px-8 py-6 text-center shadow-[0_10px_0_rgba(46,32,19,0.12)]"
          >
            <span className="font-display text-5xl font-extrabold tracking-wide text-ink sm:text-6xl">{masked}</span>
          </motion.div>
        </TiltCard>

        <div className="flex flex-wrap justify-center gap-3">
          {options.map((o) => {
            const revealed = picked !== null;
            const isAnswer = o === answer;
            const isPicked = picked === o;
            return (
              <motion.button
                key={o}
                onClick={() => choose(o)}
                whileHover={!revealed ? { y: -6, scale: 1.05, rotate: o === answer ? -3 : 3 } : {}}
                disabled={revealed}
                className={`grid h-16 w-16 place-items-center rounded-2xl border-[3px] font-display text-3xl font-extrabold transition sm:h-20 sm:w-20 sm:text-4xl ${
                  !revealed
                    ? "border-ink/25 bg-sand shadow-[0_4px_0_rgba(46,32,19,0.18)] hover:border-palm"
                    : isAnswer
                      ? "border-palm bg-palm text-sand"
                      : isPicked
                        ? "shake border-coral bg-coral/20 text-coral"
                        : "border-ink/10 bg-sand-2/40 opacity-45"
                }`}
              >
                {o}
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex min-h-[46px] flex-wrap items-center justify-between gap-3">
        <p className="font-display text-base font-bold">
          {picked === null && <span className="text-ink-soft">…فكّري في الحرف الأول للكلمة</span>}
          {picked === answer && (
            <span className="text-palm">
              أحسنتِ! الكلمة {item.say} تبدأ بحرف «{answer}» ✓
            </span>
          )}
          {picked !== null && picked !== answer && (
            <span className="text-coral">ليس هذا الحرف… الكلمة تبدأ بحرف «{answer}»</span>
          )}
        </p>
        {picked === answer && (
          <button
            onClick={() => {
              setPicked(null);
              setIdx((v) => v + 1);
            }}
            className="rounded-full bg-ink px-5 py-2.5 font-display font-bold text-sand shadow-[0_4px_0_rgba(46,32,19,0.35)]"
          >
            الكلمة التالية ←
          </button>
        )}
      </div>
    </PaperCard>
  );
}

/* ————————————————— ٢: رتّب الحروف ————————————————— */
function BuildPanel({ pack, onProgress }: { pack: ContentPack; onProgress: ProgressReport }) {
  const [wi, setWi] = useState(0);
  
  const words = pack.build;
  const word = words[wi % words.length];

  return (
    <PaperCard className="h-full p-6 sm:p-8" tape>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-display text-xs font-bold tracking-[0.28em] text-gold">النشاط ٢</span>
          <h3 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">رتّب الحروف</h3>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-ink/8 px-3 py-1 font-display text-sm font-bold text-ink-soft tabular-nums">
            {wi + 1} / {words.length}
          </span>
        </div>
      </div>
      <div className="dot-rule my-4" />
      <p className="font-display text-lg font-bold text-ink">اضطي على الحروف بالترتيب الصحيح</p>
      <BuildRound
        key={`${wi}-${word}`}
        word={word}
        pack={pack}
        onDone={(done) => onProgress("build", done, words.length)}
        onNext={() => {
          setWi((v) => v + 1);
        }}
      />
    </PaperCard>
  );
}

function BuildRound({
  word,
  pack,
  onDone,
  onNext,
}: {
  word: string;
  pack: ContentPack;
  onDone: (done: number) => void;
  onNext: () => void;
}) {
  const { celebrate } = useKanz();
  const letters = useMemo(() => stripTashkeel(word).split(""), [word]);
  const pool = useMemo(() => shuffle(letters), [letters]);
  const [placed, setPlaced] = useState<number[]>([]);
  const [wrong, setWrong] = useState<number | null>(null);
  const complete = placed.length === letters.length;

  useEffect(() => {
    if (!complete) return;
    onDone(1);
    const t = window.setTimeout(() => {
      celebrate("بنيتِ الكلمة!", 3);
    }, 300);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [complete]);

  const place = (poolIdx: number) => {
    if (complete || placed.includes(poolIdx)) return;
    const pos = placed.length;
    if (pool[poolIdx] !== letters[pos]) {
      setWrong(poolIdx);
      window.setTimeout(() => setWrong(null), 450);
      return;
    }
    setPlaced((p) => [...p, poolIdx]);
  };

  return (
    <div className="mt-4">
      <div className="flex flex-wrap justify-center gap-2.5" dir="rtl">
        {letters.map((ch, i) => {
          const filled = i < placed.length;
          return (
            <motion.div
              key={i}
              animate={filled ? { scale: [1.3, 1], rotate: [0, -6, 0] } : {}}
              transition={{ type: "spring", stiffness: 300, damping: 14 }}
              className={`grid h-16 w-14 place-items-center rounded-xl border-[3px] font-display text-3xl font-extrabold sm:h-20 sm:w-16 sm:text-4xl ${
                filled
                  ? "border-palm bg-palm/12 text-palm-dark shadow-[0_6px_14px_-8px_rgba(15,107,79,0.8)]"
                  : "border-dashed border-ink/30 bg-sand-2/70 text-ink/25"
              }`}
            >
              {filled ? letters[i] : "·"}
            </motion.div>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap justify-center gap-2.5">
        {pool.map((ch, i) => {
          const used = placed.includes(i);
          const isWrong = wrong === i;
          return (
            <motion.button
              key={i}
              onClick={() => place(i)}
              whileHover={used ? {} : { y: -6, rotate: i % 2 ? 3 : -3 }}
              whileTap={used ? {} : { scale: 0.94 }}
              disabled={used || complete}
              className={`grid h-14 w-14 place-items-center rounded-2xl border-[3px] font-display text-2xl font-extrabold transition sm:h-16 sm:w-16 sm:text-3xl ${
                used
                  ? "border-ink/10 bg-sand-2/40 text-ink/20"
                  : isWrong
                    ? "shake border-coral bg-coral/20 text-coral"
                    : "border-ink/25 bg-sand shadow-[0_4px_0_rgba(46,32,19,0.18)] hover:border-gold hover:bg-gold/15"
              }`}
            >
              {ch}
            </motion.button>
          );
        })}
      </div>

      <div className="mt-5 flex min-h-[46px] flex-wrap items-center justify-between gap-3">
        <p className="font-display text-base font-bold text-ink-soft">
          {complete ? (
            <span className="text-palm">كلمة صحيحة: {word} ✓</span>
          ) : wrong !== null ? (
            <span className="text-coral">ليس هذا الحرف… انتبهي للترتيب</span>
          ) : (
            "ابدئي بالحرف الأول"
          )}
        </p>
        {complete && (
          <button
            onClick={onNext}
            className="rounded-full bg-ink px-5 py-2.5 font-display font-bold text-sand shadow-[0_4px_0_rgba(46,32,19,0.35)]"
          >
            الكلمة التالية ←
          </button>
        )}
      </div>
    </div>
  );
}

/* ————————————————— ٣: صِل الكلمة بصورتها ————————————————— */
function MatchPanel({ pack, onProgress }: { pack: ContentPack; onProgress: ProgressReport }) {
  const { celebrate } = useKanz();
  const pairs = pack.match;
  const [selected, setSelected] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string | null>(null);

  const stickers = useMemo(() => shuffle(pairs), [pairs]);
  const words = useMemo(() => shuffle(pairs.map((p) => p.word)), [pairs]);
  const done = matched.length === pairs.length;

  const pickEmoji = (pair: (typeof pairs)[number]) => {
    if (!selected || matched.includes(pair.word)) return;
    if (selected === pair.word) {
      const next = [...matched, pair.word];
      setMatched(next);
      setSelected(null);
      onProgress("match", next.length, pairs.length);
      if (next.length === pairs.length) celebrate("وصلتِ كل الكلمات!", 4);
    } else {
      setWrong(pair.word);
      window.setTimeout(() => setWrong(null), 450);
    }
  };

  return (
    <PaperCard className="h-full p-6 sm:p-8" tape>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-display text-xs font-bold tracking-[0.28em] text-turq">النشاط ٣</span>
          <h3 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">صِل الكلمة بصورتها</h3>
        </div>
        <span className="rounded-full bg-ink/8 px-3 py-1 font-display text-sm font-bold text-ink-soft tabular-nums">
          {matched.length} / {pairs.length}
        </span>
      </div>
      <div className="dot-rule my-4" />
      <p className="font-display text-lg font-bold text-ink">
        اختاري كلمة، ثم الصقّيها على ملصقها —{" "}
        {done ? <span className="text-palm">أحسنتِ، اكتمل الكل ✓</span> : <span className="text-ink-soft">بالتوفيق!</span>}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {stickers.map((p) => {
          const isMatched = matched.includes(p.word);
          const isWrong = wrong === p.word;
          return (
            <TiltCard key={p.word} intensity={12}>
              <button
                onClick={() => pickEmoji(p)}
                disabled={isMatched}
                className={`relative grid aspect-square w-full place-items-center rounded-3xl border-[3px] text-5xl transition ${
                  isMatched
                    ? "border-gold bg-gold/20"
                    : isWrong
                      ? "shake border-coral bg-coral/15"
                      : selected
                        ? "border-turq bg-turq/10"
                        : "border-ink/20 bg-sand-2 hover:border-turq"
                }`}
                aria-label={`ملصق ${p.word}`}
              >
                <motion.span whileHover={{ scale: 1.15, rotate: 6 }}>{p.emoji}</motion.span>
                {isMatched && (
                  <span className="absolute -left-1.5 -top-1.5 grid h-6 w-6 place-items-center rounded-full bg-palm text-xs text-sand">
                    ✓
                  </span>
                )}
              </button>
            </TiltCard>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap gap-2.5">
        {words.map((w) => {
          const isMatched = matched.includes(w);
          const isSel = selected === w;
          return (
            <button
              key={w}
              onClick={() => {
                if (isMatched) return;
                setSelected(w);
              }}
              className={`rounded-xl border-[3px] px-4 py-2.5 font-display text-xl font-extrabold transition ${
                isMatched
                  ? "border-palm/30 bg-palm/10 text-palm/50 line-through"
                  : isSel
                    ? "border-turq bg-turq text-sand shadow-[0_4px_0_rgba(11,86,88,0.9)]"
                    : "border-ink/20 bg-sand hover:border-gold hover:bg-gold/15"
              }`}
            >
              {w}
            </button>
          );
        })}
      </div>
    </PaperCard>
  );
}

/* ————————————————— ٤: الحرف الأول ————————————————— */
function InitialPanel({ pack, onProgress }: { pack: ContentPack; onProgress: ProgressReport }) {
  const { celebrate } = useKanz();
  const items = pack.initial;
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const it = items[i % items.length];
  const finished = i >= items.length;

  const choose = (letter: string) => {
    if (picked) return;
    setPicked(letter);
    if (letter === it.letter) {
      celebrate("الحرف الأول صحيح!", 2);
      setScore((s) => s + 1);
      onProgress("initial", i + 1, items.length);
    } else {
    }
  };

  if (finished) {
    return (
      <PaperCard className="flex h-full flex-col items-center justify-center gap-4 p-10 text-center" tape>
        <Gem size={72} />
        <h3 className="font-display text-3xl font-extrabold text-ink">
          أجبتِ {score} من {items.length} إجابة صحيحة
        </h3>
        <p className="text-ink-soft">تدرّب على الأصوات المتقاربة يجعل قراءتك أدق.</p>
        <button
          onClick={() => {
            setI(0);
            setPicked(null);
            setScore(0);
          }}
          className="rounded-full bg-palm px-6 py-3 font-display font-bold text-sand shadow-[0_4px_0_var(--color-palm-dark)]"
        >
          أعيدي النشاط
        </button>
      </PaperCard>
    );
  }

  return (
    <PaperCard className="h-full p-6 sm:p-8" tape>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-display text-xs font-bold tracking-[0.28em] text-coral">النشاط ٤</span>
          <h3 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">الحرف الأول</h3>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-ink/8 px-3 py-1 font-display text-sm font-bold text-ink-soft tabular-nums">
            {i + 1} / {items.length}
          </span>
        </div>
      </div>
      <div className="dot-rule my-4" />
      <p className="font-display text-lg font-bold text-ink">ما الحرف الذي تبدأ به هذه الصورة؟</p>

      <div className="mt-4 flex flex-col items-center gap-5">
        <TiltCard intensity={10}>
          <motion.div
            whileHover={{ scale: 1.06 }}
            className="grid h-32 w-32 place-items-center rounded-3xl border-[4px] border-ink/15 bg-sand-2 text-7xl shadow-[0_10px_0_rgba(46,32,19,0.12)]"
          >
            {it.emoji}
          </motion.div>
        </TiltCard>

        <div className="flex flex-wrap justify-center gap-3">
          {it.options.map((o: string) => {
            const isAnswer = o === it.letter;
            const isPicked = picked === o;
            const revealed = picked !== null;
            return (
              <motion.button
                key={o}
                onClick={() => choose(o)}
                whileHover={!revealed ? { y: -6, scale: 1.04 } : {}}
                disabled={revealed}
                className={`grid h-16 w-16 place-items-center rounded-2xl border-[3px] font-display text-3xl font-extrabold transition sm:h-20 sm:w-20 sm:text-4xl ${
                  !revealed
                    ? "border-ink/25 bg-sand shadow-[0_4px_0_rgba(46,32,19,0.18)] hover:border-coral"
                    : isAnswer
                      ? "border-palm bg-palm text-sand"
                      : isPicked
                        ? "shake border-coral bg-coral/20 text-coral"
                        : "border-ink/10 bg-sand-2/40 opacity-45"
                }`}
              >
                {o}
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex min-h-[46px] flex-wrap items-center justify-between gap-3">
        <p className="font-display text-base font-bold text-ink-soft">
          {picked === null
            ? `${it.word} — انصتي ثم اختاري`
            : picked === it.letter
              ? <span className="text-palm">إجابة صحيحة ✓</span>
              : <span className="text-coral">الصحيح هو «{it.letter}»</span>}
        </p>
        {picked && (
          <button
            onClick={() => {
              setPicked(null);
              setI((v) => v + 1);
            }}
            className="rounded-full bg-ink px-5 py-2.5 font-display font-bold text-sand shadow-[0_4px_0_rgba(46,32,19,0.35)]"
          >
            السؤال التالي ←
          </button>
        )}
      </div>
    </PaperCard>
  );
}
