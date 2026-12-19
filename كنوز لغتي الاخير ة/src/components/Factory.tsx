"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useKanz } from "@/components/KanzContext";
import { Gem, IconCheck, IconCopy, IconLink, IconSpark, SectionHeading } from "@/components/brand";
import { INITIATIVES, SCHOOL_DEFAULT, initiativeBySlug } from "@/lib/content";

type Created = { slug: string; editToken: string };
type Row = {
  slug: string;
  title: string | null;
  schoolName: string;
  principalName: string;
  teacherName: string;
  studentName: string;
  className: string | null;
  initiativeSlug: string;
  createdAt: string;
};

const EMPTY = {
  initiativeSlug: INITIATIVES[0].slug,
  title: "",
  schoolName: SCHOOL_DEFAULT,
  principalName: "",
  teacherName: "",
  studentName: "",
  className: "",
  note: "",
};

const TOKENS_KEY = "kanz:edit-tokens";

function readTokens(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(TOKENS_KEY) || "{}");
  } catch {
    return {};
  }
}

export default function Factory() {
  const { celebrate } = useKanz();
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [created, setCreated] = useState<Created | null>(null);
  const [rows, setRows] = useState<Row[]>([]);
  const [tokens, setTokens] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState<string | null>(null);

  const load = () => {
    fetch("/api/copies")
      .then((r) => r.json())
      .then((d: { items?: Row[] }) => setRows(d.items ?? []))
      .catch(() => setRows([]));
  };

  useEffect(() => {
    load();
    setTokens(readTokens());
  }, []);

  const set = (k: keyof typeof EMPTY, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.schoolName.trim() || !form.principalName.trim() || !form.teacherName.trim() || !form.studentName.trim()) {
      setError("أكملي الحقول الأربعة: اسم المدرسة، المديرة، المعلمة، الطالبة/الطالب.");
      
      
      return;
    }
    setError(null);
    setBusy(true);
    try {
      const res = await fetch("/api/copies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "تعذّر إنشاء النسخة");
      const createdData = data as Created;
      setCreated(createdData);
      const nextTokens = { ...readTokens(), [createdData.slug]: createdData.editToken };
      try {
        localStorage.setItem(TOKENS_KEY, JSON.stringify(nextTokens));
      } catch {
        /* ignore */
      }
      setTokens(nextTokens);
      load();
      
      celebrate("أُنشئت نسختك!", 5);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : "خطأ غير متوقع");
      
    } finally {
      setBusy(false);
    }
  };

  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const viewUrl = created ? `${origin}/copy/${created.slug}` : "";
  const editUrl = created ? `${origin}/copy/${created.slug}/edit?t=${created.editToken}` : "";

  const copy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* ignore */
    }
    setCopied(key);
    
    window.setTimeout(() => setCopied(null), 1800);
  };

  const field = (
    label: string,
    key: keyof typeof EMPTY,
    placeholder: string,
    required = false,
    type = "text"
  ) => (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-1.5 font-display text-[13px] font-bold tracking-wide text-palm-dark">
        {label}
        {required && <span className="text-coral">*</span>}
      </span>
      <input
        type={type}
        value={form[key]}
        onChange={(e) => set(key, e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border-[3px] border-ink/15 bg-sand-2/70 px-4 py-3 text-[15px] font-bold text-ink outline-none transition placeholder:font-normal placeholder:text-ink/35 focus:border-palm focus:bg-sand"
      />
    </label>
  );

  return (
    <section id="factory" className="scroll-mt-24 py-14 sm:py-20">
      <SectionHeading
        kicker="الإنتاج المعرفي"
        title={
          <>
            مصنع النسخ: <span className="text-coral">نسخة مستقلة</span> لكل مبادرة
          </>
        }
        sub="املئي الصندوق الأول — اسم المدرسة والمديرة والمعلمة والطالبة — فتُنشأ نسخة معزولة تماماً برابطين: رابط مشاهدة وتنفيذ ترسلينه للفئات المستهدفة، ورابط تعديل خاص يبقي عندكِ وحدكِ."
      />

      <div className="mt-8 grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        {/* ————— نموذج الإنشاء ————— */}
        <form onSubmit={submit} className="torn paper relative p-6 shadow-[0_20px_44px_-26px_rgba(46,32,19,0.7)] sm:p-8">
          <span className="tape" aria-hidden="true" />
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="font-display text-xs font-bold tracking-[0.28em] text-palm">الخطوة الأولى</span>
              <h3 className="font-display text-2xl font-extrabold text-ink">صندوق بيانات النسخة</h3>
            </div>
            <IconSpark size={26} className="text-gold" />
          </div>
          <div className="dot-rule my-5" />

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block sm:col-span-2">
              <span className="mb-1.5 font-display text-[13px] font-bold tracking-wide text-palm-dark">
                المبادرة <span className="text-coral">*</span>
              </span>
              <select
                value={form.initiativeSlug}
                onChange={(e) => set("initiativeSlug", e.target.value)}
                className="w-full rounded-xl border-[3px] border-ink/15 bg-sand-2/70 px-4 py-3 text-[15px] font-bold text-ink outline-none transition focus:border-palm focus:bg-sand"
              >
                {INITIATIVES.map((i) => (
                  <option key={i.slug} value={i.slug}>
                    {i.name} — {i.tagline}
                  </option>
                ))}
              </select>
            </label>

            {field("اسم المدرسة", "schoolName", "مثال: مدرسة أميمة بنت الحارث للطفولة المبكرة", true)}
            {field("اسم المديرة", "principalName", "مثال: أ. نورة العتيبي", true)}
            {field("اسم المعلمة", "teacherName", "مثال: أ. هند الشمري", true)}
            {field("اسم الطالب / الطالبة", "studentName", "مثال: لمى عبدالله", true)}
            {field("الصف أو الشعبة (اختياري)", "className", "مثال: الروضة الثانية — مجموعة ب")}
            {field("عنوان النسخة (اختياري)", "title", "مثال: نشاط الأسبوع السابع")}

            <label className="block sm:col-span-2">
              <span className="mb-1.5 font-display text-[13px] font-bold tracking-wide text-palm-dark">
                ملاحظة للمعلمة (اختياري)
              </span>
              <textarea
                value={form.note}
                onChange={(e) => set("note", e.target.value)}
                rows={3}
                placeholder="تُعرض في بطاقة التنفيذ: أهداف النشاط، الوقت المخصص، طريقة المتابعة…"
                className="w-full rounded-xl border-[3px] border-ink/15 bg-sand-2/70 px-4 py-3 text-[15px] text-ink outline-none transition placeholder:text-ink/35 focus:border-palm focus:bg-sand"
              />
            </label>
          </div>

          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 rounded-xl border-2 border-coral/40 bg-coral/10 px-4 py-3 text-sm font-bold text-coral"
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          <button
            type="submit"
            disabled={busy}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-palm px-6 py-4 font-display text-lg font-extrabold text-sand shadow-[0_5px_0_var(--color-palm-dark)] transition hover:-translate-y-0.5 disabled:opacity-60 sm:w-auto"
          >
            {busy ? "جارٍ الإنشاء…" : "أنشئي النسخة واحصلي على الروابط"}
            <Gem size={20} />
          </button>
        </form>

        {/* ————— الروابط بعد الإنشاء ————— */}
        <div className="space-y-5">
          <div className="rounded-3xl border-[3px] border-dashed border-gold/60 bg-gold/10 p-6">
            <div className="flex items-center gap-2">
              <IconLink className="text-gold" />
              <span className="font-display text-sm font-extrabold tracking-wide text-ink">رابطان لكل نسخة</span>
            </div>
            <ul className="mt-3 space-y-3 text-sm leading-relaxed text-ink-soft">
              <li className="flex gap-2.5">
                <span className="mt-1 h-3 w-3 shrink-0 rotate-45 bg-palm" />
                <span>
                  <b className="text-ink">رابط المشاهدة والتنفيذ:</b> يُرسل للفئة المستهدفه (الطالبة/ولي الأمر)
                  ليعمل الأنشطة ويجمع الجواهر — بلا أي أدوات تعديل.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-1 h-3 w-3 shrink-0 rotate-45 bg-coral" />
                <span>
                  <b className="text-ink">رابط التعديل الخاص:</b> يفتح بطاقة النسخة نفسها ويُغيّر بياناتها.
                  احتفظي به ولا ترسلينه مع رابط التنفيذ.
                </span>
              </li>
            </ul>
          </div>

          <AnimatePresence mode="wait">
            {created ? (
              <motion.div
                key={created.slug}
                initial={{ opacity: 0, y: 20, rotate: -1 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                className="torn paper p-6 shadow-[0_18px_40px_-24px_rgba(46,32,19,0.7)]"
              >
                <span className="tape" aria-hidden="true" />
                <div className="flex items-center justify-between">
                  <h4 className="font-display text-xl font-extrabold text-ink">جاهزة! انسخي الروابط</h4>
                  <span className="rounded-full bg-palm px-3 py-1 font-display text-xs font-bold text-sand">مُنشأة</span>
                </div>
                <div className="dot-rule my-4" />

                <LinkRow
                  tone="palm"
                  label="المشاهدة والتنفيذ"
                  hint="للفئة المستهدفة"
                  url={viewUrl}
                  copied={copied === "view"}
                  onCopy={() => copy(viewUrl, "view")}
                />
                <LinkRow
                  tone="coral"
                  label="التعديل الخاص"
                  hint="لكِ وحدكِ"
                  url={editUrl}
                  copied={copied === "edit"}
                  onCopy={() => copy(editUrl, "edit")}
                />

                <p className="mt-4 flex items-start gap-2 rounded-xl bg-palm/10 p-3 text-[13px] leading-relaxed text-palm-dark">
                  <IconCheck size={16} className="mt-0.5 shrink-0" />
                  هذه النسخة منفصلة تماماً عن غيرها: بياناتها وروابطها وطابعها الخاص.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="relative overflow-hidden rounded-3xl border-[3px] border-ink/15"
              >
                <img src="images/craft.jpg" alt="مكتب المعلمة: ورق مقصوص وجواهر" className="h-44 w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-sand via-sand/60 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-display text-lg font-extrabold text-ink">لا توجد نسخ بعد</p>
                  <p className="text-sm text-ink-soft">أول نسخة تُنشأ ستظهر هنا مع روابطها.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ————— قائمة النسخ ————— */}
      <div className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-2xl font-extrabold text-ink">
            النسخ المنشورة <span className="text-gold tabular-nums">({rows.length})</span>
          </h3>
          <button
            onClick={load}
            className="rounded-full border-2 border-ink/20 px-4 py-2 font-display text-sm font-bold text-ink-soft transition hover:border-palm hover:text-palm"
          >
            تحديث القائمة
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {rows.length === 0 && (
            <p className="rounded-2xl border-2 border-dashed border-ink/20 p-6 text-center text-ink-soft">
              …جارٍ التحميل أو لا توجد نسخ بعد.
            </p>
          )}
          {rows.map((r, i) => {
            const init = initiativeBySlug(r.initiativeSlug);
            const token = tokens[r.slug];
            return (
              <motion.div
                key={r.slug}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: Math.min(i * 0.05, 0.4) }}
                className="flex flex-wrap items-center gap-4 rounded-2xl border-2 border-ink/12 bg-sand-2/60 p-4 transition hover:border-palm/50"
              >
                <span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-xl font-display text-lg font-extrabold text-sand"
                  style={{ background: init.color }}
                >
                  {init.name.slice(0, 1)}
                </span>
                <div className="min-w-[190px] flex-1">
                  <p className="font-display text-base font-extrabold text-ink">
                    {r.title || init.name}
                    <span className="mr-2 text-sm font-bold text-ink-soft">— {init.name}</span>
                  </p>
                  <p className="truncate text-sm text-ink-soft">
                    {r.schoolName} · {r.studentName} · {r.className || "بلا صف"}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={`/copy/${r.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    onClick={undefined}
                    className="rounded-full bg-palm px-4 py-2 font-display text-sm font-bold text-sand transition hover:bg-palm-dark"
                  >
                    المشاهدة والتنفيذ
                  </a>
                  <a
                    href={token ? `/copy/${r.slug}/edit?t=${token}` : "#factory"}
                    target={token ? "_blank" : undefined}
                    rel="noreferrer"
                    onClick={undefined}
                    className={`rounded-full border-2 px-4 py-2 font-display text-sm font-bold transition ${
                      token
                        ? "border-coral text-coral hover:bg-coral/10"
                        : "border-ink/20 text-ink/40"
                    }`}
                    title={token ? "فتح التعديل" : "رابط التعديل غير محفوظ على هذا الجهاز"}
                  >
                    {token ? "التعديل" : "التعديل (غير محفوظ)"}
                  </a>
                  <button
                    onClick={() => copy(`${origin}/copy/${r.slug}`, `row-${r.slug}`)}
                    className="grid h-9 w-9 place-items-center rounded-full border-2 border-ink/20 text-ink-soft transition hover:border-gold hover:text-gold"
                    aria-label="نسخ رابط التنفيذ"
                  >
                    {copied === `row-${r.slug}` ? <IconCheck size={15} /> : <IconCopy size={15} />}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function LinkRow({
  tone: t,
  label,
  hint,
  url,
  copied,
  onCopy,
}: {
  tone: "palm" | "coral";
  label: string;
  hint: string;
  url: string;
  copied: boolean;
  onCopy: () => void;
}) {
  const accent = t === "palm" ? "border-palm bg-palm/8" : "border-coral bg-coral/8";
  const chip = t === "palm" ? "bg-palm text-sand" : "bg-coral text-sand";
  return (
    <div className={`mb-3 rounded-2xl border-[3px] ${accent} p-3`}>
      <div className="flex items-center justify-between gap-2">
        <span className={`rounded-full px-2.5 py-1 font-display text-[11px] font-extrabold ${chip}`}>{label}</span>
        <span className="text-[11px] font-bold text-ink-soft">{hint}</span>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <input
          readOnly
          value={url}
          onFocus={(e) => e.currentTarget.select()}
          className="min-w-0 flex-1 rounded-lg border border-ink/15 bg-sand px-3 py-2 text-[13px] font-bold text-ink-soft"
          dir="ltr"
        />
        <button
          onClick={onCopy}
          className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 font-display text-[13px] font-extrabold transition ${
            copied ? "bg-gold text-ink" : "bg-ink text-sand hover:bg-ink/85"
          }`}
        >
          {copied ? <IconCheck size={14} /> : <IconCopy size={14} />}
          {copied ? "نُسخ" : "نسخ"}
        </button>
      </div>
    </div>
  );
}
