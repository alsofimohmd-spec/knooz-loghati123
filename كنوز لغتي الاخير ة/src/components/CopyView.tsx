"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import Activities, { type ProgressReport } from "@/components/Activities";
import StudentGate from "@/components/StudentGate";
import { useKanz } from "@/components/KanzContext";
import { Gem, IconCheck, IconCopy, IconPrinter, IconLink, Logo, SectionHeading } from "@/components/brand";
import { TreasureChest3D } from "@/components/Scene3D";
import { CLASS_LEVELS, INITIATIVES, initiativeBySlug } from "@/lib/content";

export type CopyData = {
  slug: string;
  initiativeSlug: string;
  title: string | null;
  schoolName: string;
  principalName: string;
  teacherName: string;
  studentName: string;
  className: string | null;
  note: string | null;
};

export type StudentData = {
  name: string;
  className: string;
  gems: number;
  stars: number;
};

const STORE_KEY = (slug: string) => `kanz:student:${slug}`;

/* ————— بطاقة الهوية في رأس النسخة ————— */
function IdentityCard({ data, student }: { data: CopyData; student: StudentData | null }) {
  const init = initiativeBySlug(data.initiativeSlug);
  return (
    <div className="torn paper relative p-6 shadow-[0_20px_44px_-26px_rgba(46,32,19,0.75)] sm:p-8">
      <span className="tape" aria-hidden="true" />
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span
            className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-display text-xs font-extrabold tracking-wide text-sand"
            style={{ background: init.color }}
          >
            {init.name}
          </span>
          <h1 className="mt-3 text-[clamp(1.7rem,4.5vw,2.9rem)] font-extrabold leading-tight text-ink">
            {data.title || `نسخة ${student?.name ?? data.studentName}`}
          </h1>
          <p className="mt-1 font-script text-lg text-palm">{init.tagline}</p>
        </div>
        <div className="hidden sm:block">
          <Logo size={56} />
        </div>
      </div>

      <div className="dot-rule my-5" />

      <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["المدرسة", data.schoolName],
          ["المديرة", data.principalName],
          ["المعلمة", data.teacherName],
          ["الطالب/الطالبة", student?.name ?? data.studentName],
        ].map(([label, value], i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 * i }}
            className="rounded-2xl border-2 border-ink/12 bg-sand-2/70 p-3.5"
          >
            <dt className="font-display text-[11px] font-extrabold tracking-[0.22em] text-palm">{label}</dt>
            <dd className="mt-1 font-display text-[15px] font-extrabold leading-snug text-ink">{value}</dd>
          </motion.div>
        ))}
      </dl>

      <div className="mt-3 flex flex-wrap gap-2">
        <span className="rounded-full border-2 border-dashed border-ink/25 px-4 py-1.5 text-sm font-bold text-ink-soft">
          {student?.className ?? data.className ?? "بلا صف"}
        </span>
        {student && (
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-gold/50 bg-gold/15 px-4 py-1.5 text-sm font-bold text-ink">
            <Gem size={15} /> {student.gems} جوهرة في هذه النسخة
          </span>
        )}
      </div>
    </div>
  );
}

/* ————— الشهادة ————— */
function Certificate({ data, student }: { data: CopyData; student: StudentData | null }) {
  const { gems, celebrate } = useKanz();
  const init = initiativeBySlug(data.initiativeSlug);
  const name = student?.name ?? data.studentName;
  return (
    <div
      id="certificate"
      className="relative overflow-hidden rounded-[28px] border-[6px] border-double border-gold bg-[#FFFBF2] p-6 text-center shadow-[0_22px_46px_-28px_rgba(46,32,19,0.8)] sm:p-10"
    >
      <div className="pointer-events-none absolute inset-3 rounded-[20px] border border-dashed border-gold/50" />
      <Logo size={54} className="mx-auto" />
      <p className="mt-3 font-display text-xs font-extrabold tracking-[0.4em] text-palm">شهادة تقدير</p>
      <h3 className="mt-2 text-[clamp(1.6rem,4vw,2.6rem)] font-extrabold leading-tight text-ink">{name}</h3>
      <p className="mx-auto mt-3 max-w-xl text-[15px] leading-loose text-ink-soft">
        أتمّت أنشطة مبادرة «{init.name}» في {data.schoolName} بإشراف المديرة {data.principalName} ومعلّمتها{" "}
        {data.teacherName}، وجمعت <b className="text-gold tabular-nums">{gems}</b> جوهرة من خزانة الكنوز.
      </p>
      <div className="dot-rule my-5" />
      <div className="flex flex-wrap items-center justify-center gap-6">
        <div>
          <p className="font-display text-2xl font-extrabold text-palm tabular-nums">{gems}</p>
          <p className="text-[11px] font-bold text-ink-soft">جوهرة</p>
        </div>
        <Gem size={44} />
        <div>
          <p className="font-display text-2xl font-extrabold text-palm">{student?.className ?? data.className ?? "—"}</p>
          <p className="text-[11px] font-bold text-ink-soft">الصف</p>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap justify-center gap-3 print:hidden">
        <button
          onClick={() => {
            
            celebrate("أحسنتِ يا بطلة!", 3);
            
            window.setTimeout(() => window.print(), 1400);
          }}
          className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 font-display font-extrabold text-ink shadow-[0_4px_0_rgba(146,102,20,0.6)] transition hover:bg-gold-light"
        >
          <IconPrinter size={17} /> اطبعي الشهادة
        </button>
        <button
          onClick={undefined}
          className="inline-flex items-center gap-2 rounded-full border-2 border-palm px-5 py-3 font-display font-extrabold text-palm transition hover:bg-palm/10"
        >
          <Gem size={17} /> شجّعي الطفلة
        </button>
      </div>
    </div>
  );
}

/* ————— النسخة العامة: تسجيل ثم تنفيذ ————— */
export function CopyExecution({ data }: { data: CopyData }) {
  const { setSink, restoreGems, gems } = useKanz();
  const [student, setStudent] = useState<StudentData | null>(null);
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);
  const init = initiativeBySlug(data.initiativeSlug);
  const url = typeof window !== "undefined" ? window.location.href : "";

  const classes = Array.from(new Set([data.className, ...CLASS_LEVELS].filter(Boolean) as string[]));

  // استرجاع التسجيل المحلي ثم من الخادم
  useEffect(() => {
    let alive = true;
    let stored: { name: string; className: string } | null = null;
    try {
      const raw = localStorage.getItem(STORE_KEY(data.slug));
      if (raw) {
        const parsed = JSON.parse(raw) as { name: string; className: string };
        if (parsed?.name) {
          stored = parsed;
          setStudent({ name: parsed.name, className: parsed.className, gems: 0, stars: 0 });
        }
      }
    } catch {
      /* ignore */
    }
    if (!stored) return () => {
      alive = false;
    };
    fetch(`/api/copies/${data.slug}/students?name=${encodeURIComponent(stored.name)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d: StudentData | null) => {
        if (!alive || !d?.name) return;
        setStudent(d);
        if (d.gems > 0) restoreGems(d.gems);
      })
      .catch(() => null);
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.slug]);

  const register = async (name: string, className: string) => {
    setBusy(true);
    try {
      const res = await fetch(`/api/copies/${data.slug}/students`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, className }),
      });
      const d: StudentData = await res.json();
      setStudent(d);
      try {
        localStorage.setItem(STORE_KEY(data.slug), JSON.stringify({ name, className }));
      } catch {
        /* ignore */
      }
      if (d.gems > 0) restoreGems(d.gems);
      
    } catch {
      setStudent({ name, className, gems: 0, stars: 0 });
    } finally {
      setBusy(false);
    }
  };

  // مصبّ الجواهر إلى الخادم لهذه النسخة وهذا الطالب
  useEffect(() => {
    setSink((total) => {
      if (!student) return;
      void fetch(`/api/copies/${data.slug}/students`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: student.name, className: student.className, gems: total }),
      }).catch(() => null);
    });
    return () => setSink(undefined);
  }, [data.slug, student, setSink]);

  const onProgress: ProgressReport = useCallback((activity, done, total) => {
    if (!student) return;
    void fetch(`/api/copies/${data.slug}/students`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: student.name, className: student.className, activity, done, total }),
    }).catch(() => null);
  }, [data.slug, student]);

  return (
    <div className="space-y-8">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <a
          href="/"
          onClick={undefined}
          className="inline-flex items-center gap-2 rounded-full border-2 border-ink/20 bg-sand-2 px-4 py-2 font-display text-sm font-bold text-ink transition hover:border-palm hover:text-palm"
        >
          ← العودة إلى منصة كنوز لغتي
        </a>
        <span className="inline-flex items-center gap-2 rounded-full bg-palm/10 px-4 py-2 font-display text-xs font-extrabold tracking-wide text-palm-dark">
          نسخة تنفيذ مستقلة · {init.name}
        </span>
      </div>

      <IdentityCard data={data} student={student} />

      {data.note && (
        <div className="rounded-3xl border-[3px] border-dashed border-turq/50 bg-turq/8 p-5">
          <p className="font-display text-xs font-extrabold tracking-[0.28em] text-turq">ملاحظة المعلمة</p>
          <p className="mt-2 text-[15px] leading-loose text-ink">{data.note}</p>
        </div>
      )}

      {/* صندوق التسجيل قبل الأنشطة */}
      {!student ? (
        <>
          <StudentGate
            classes={classes}
            defaultClass={data.className}
            defaultName={data.studentName}
            onRegister={register}
            schoolName={data.schoolName}
          />
          {busy && <p className="text-center font-display font-bold text-ink-soft">جارٍ تسجيلك…</p>}
        </>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-3 print:hidden">
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(url);
                } catch {
                  /* ignore */
                }
                setCopied(true);
                
                window.setTimeout(() => setCopied(false), 1800);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-palm px-5 py-3 font-display font-extrabold text-sand shadow-[0_4px_0_var(--color-palm-dark)]"
            >
              {copied ? <IconCheck size={16} /> : <IconCopy size={16} />} {copied ? "نُسخ الرابط" : "انسخي رابط التنفيذ"}
            </button>
            <button
              onClick={() => {
                try {
                  localStorage.removeItem(STORE_KEY(data.slug));
                } catch {
                  /* ignore */
                }
                setStudent(null);
                
              }}
              className="inline-flex items-center gap-2 rounded-full border-2 border-dashed border-ink/25 px-4 py-2.5 text-sm font-bold text-ink-soft transition hover:border-coral hover:text-coral"
            >
              تسجيل خروج / اسم آخر
            </button>
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-dashed border-ink/25 px-4 py-2.5 text-xs font-bold text-ink-soft">
              <IconLink size={14} /> صفحة تنفيذ بلا أدوات تعديل
            </span>
          </div>

          <Activities
            heading={false}
            initiative={init}
            studentName={student.name}
            onProgress={onProgress}
            showChest
          />

          <Certificate data={data} student={student} />
        </>
      )}
    </div>
  );
}

/* ————— نسخة التعديل ————— */
type StudentRow = {
  name: string;
  className: string;
  gems: number;
  stars: number;
  rounds: number;
  progress: Record<string, { done: number; total: number }> | null;
  lastActivity: string | null;
  updatedAt: string;
};

export function CopyEditor({ data, token, viewPath }: { data: CopyData; token: string; viewPath: string }) {
  
  const [form, setForm] = useState({
    initiativeSlug: data.initiativeSlug,
    title: data.title ?? "",
    schoolName: data.schoolName,
    principalName: data.principalName,
    teacherName: data.teacherName,
    studentName: data.studentName,
    className: data.className ?? "",
    note: data.note ?? "",
  });
  const [state, setState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [students, setStudents] = useState<StudentRow[]>([]);
  const [loaded, setLoaded] = useState(false);
  const init = initiativeBySlug(form.initiativeSlug);

  const loadStudents = useCallback(() => {
    fetch(`/api/copies/${data.slug}/students?t=${encodeURIComponent(token)}`)
      .then((r) => (r.ok ? r.json() : { items: [] }))
      .then((d: { items?: StudentRow[] }) => {
        setStudents(d.items ?? []);
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  }, [data.slug]);

  useEffect(() => {
    loadStudents();
  }, [loadStudents]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("saving");
    try {
      const res = await fetch(`/api/copies/${data.slug}?t=${encodeURIComponent(token)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setState("saved");
      
      
      window.setTimeout(() => setState("idle"), 2600);
    } catch {
      setState("error");
      
    }
  };

  const input = (label: string, key: keyof typeof form, ph: string, span = false) => (
    <label className={span ? "block sm:col-span-2" : "block"}>
      <span className="mb-1.5 block font-display text-[13px] font-bold text-palm-dark">{label}</span>
      <input
        value={form[key]}
        onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
        placeholder={ph}
        className="w-full rounded-xl border-[3px] border-ink/15 bg-sand-2/70 px-4 py-3 text-[15px] font-bold text-ink outline-none transition focus:border-palm focus:bg-sand"
      />
    </label>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border-[3px] border-coral/40 bg-coral/8 p-4">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-coral font-display font-extrabold text-sand">
            ✎
          </span>
          <div>
            <p className="font-display text-base font-extrabold text-ink">وضع التعديل الخاص</p>
            <p className="text-xs text-ink-soft">هذا الرابط لا يُرسل مع رابط التنفيذ.</p>
          </div>
        </div>
        <a
          href={viewPath}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-ink px-4 py-2.5 font-display text-sm font-bold text-sand transition hover:bg-ink/85"
        >
          افتحي رابط التنفيذ ←
        </a>
      </div>

      <form onSubmit={save} className="torn paper relative p-6 shadow-[0_20px_44px_-26px_rgba(46,32,19,0.7)] sm:p-8">
        <span className="tape" aria-hidden="true" />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-display text-xs font-extrabold tracking-[0.28em] text-palm">نسخة {init.name}</span>
            <h1 className="font-display text-2xl font-extrabold text-ink">تعديل بيانات النسخة</h1>
          </div>
          <Logo size={46} />
        </div>
        <div className="dot-rule my-5" />

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block sm:col-span-2">
            <span className="mb-1.5 block font-display text-[13px] font-bold text-palm-dark">المبادرة</span>
            <select
              value={form.initiativeSlug}
              onChange={(e) => setForm((f) => ({ ...f, initiativeSlug: e.target.value }))}
              className="w-full rounded-xl border-[3px] border-ink/15 bg-sand-2/70 px-4 py-3 text-[15px] font-bold text-ink outline-none focus:border-palm"
            >
              {INITIATIVES.map((i) => (
                <option key={i.slug} value={i.slug}>
                  {i.name}
                </option>
              ))}
            </select>
          </label>
          {input("اسم المدرسة", "schoolName", "المدرسة")}
          {input("اسم المديرة", "principalName", "المديرة")}
          {input("اسم المعلمة", "teacherName", "المعلمة")}
          {input("اسم الطالب / الطالبة (الافتراضي)", "studentName", "الطالبة")}
          {input("الصف أو الشعبة (الافتراضي)", "className", "الصف")}
          {input("عنوان النسخة", "title", "العنوان")}
          <label className="block sm:col-span-2">
            <span className="mb-1.5 block font-display text-[13px] font-bold text-palm-dark">ملاحظة المعلمة</span>
            <textarea
              rows={3}
              value={form.note}
              onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
              placeholder="أهداف النشاط، الوقت المخصص، طريقة المتابعة…"
              className="w-full rounded-xl border-[3px] border-ink/15 bg-sand-2/70 px-4 py-3 text-[15px] text-ink outline-none focus:border-palm"
            />
          </label>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={state === "saving"}
            className="rounded-full bg-palm px-6 py-3.5 font-display font-extrabold text-sand shadow-[0_5px_0_var(--color-palm-dark)] transition hover:-translate-y-0.5 disabled:opacity-60"
          >
            {state === "saving" ? "جارٍ الحفظ…" : "احفظي التغييرات"}
          </button>
          {state === "saved" && (
            <span className="inline-flex items-center gap-2 rounded-full bg-gold/25 px-4 py-2 font-display text-sm font-extrabold text-ink">
              <IconCheck size={15} /> حُفظت البيانات
            </span>
          )}
          {state === "error" && (
            <span className="rounded-full bg-coral/20 px-4 py-2 font-display text-sm font-extrabold text-coral">
              تعذّر الحفظ — تحقّقي من الرابط
            </span>
          )}
        </div>
      </form>

      {/* سجل الطلاب المسجّلين في هذه النسخة */}
      <div className="torn paper relative p-6 shadow-[0_20px_44px_-26px_rgba(46,32,19,0.7)] sm:p-8">
        <span className="tape" aria-hidden="true" />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-display text-xs font-extrabold tracking-[0.28em] text-gold">سجل التسجيل</span>
            <h2 className="font-display text-2xl font-extrabold text-ink">
              الطلاب المسجّلون <span className="text-gold tabular-nums">({students.length})</span>
            </h2>
            <p className="mt-1 text-sm text-ink-soft">من فتحوا رابط التنفيذ وسجّلوا أسماءهم وصفوفهم.</p>
          </div>
          <button
            onClick={loadStudents}
            className="rounded-full border-2 border-ink/20 px-4 py-2 font-display text-sm font-bold text-ink-soft transition hover:border-palm hover:text-palm"
          >
            تحديث السجل
          </button>
        </div>
        <div className="dot-rule my-5" />

        {loaded && students.length === 0 && (
          <p className="rounded-2xl border-2 border-dashed border-ink/20 p-6 text-center text-ink-soft">
            لا يوجد تسجيل بعد — أرسلي رابط التنفيذ للفئة المستهدفة.
          </p>
        )}

        <div className="space-y-3">
          {students.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: Math.min(i * 0.05, 0.4) }}
              className="flex flex-wrap items-center gap-4 rounded-2xl border-2 border-ink/12 bg-sand-2/60 p-4"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-palm/12 font-display text-lg font-extrabold text-palm-dark">
                {s.name.slice(0, 1)}
              </span>
              <div className="min-w-[170px] flex-1">
                <p className="font-display text-base font-extrabold text-ink">{s.name}</p>
                <p className="text-sm text-ink-soft">{s.className}</p>
              </div>
              <div className="flex items-center gap-1.5 rounded-full border-2 border-gold/50 bg-gold/15 px-3 py-1.5">
                <Gem size={15} />
                <span className="font-display text-sm font-extrabold text-ink tabular-nums">{s.gems}</span>
              </div>
              <div className="text-xs font-bold text-ink-soft">
                {Object.entries(s.progress ?? {}).map(([k, v]) => (
                  <span key={k} className="me-2 rounded-full bg-ink/8 px-2 py-0.5">
                    {k === "listen"
                      ? "استماع"
                      : k === "build"
                        ? "ترتيب"
                        : k === "match"
                          ? "ربط"
                          : "حرف أول"}{" "}
                    {v.done}/{v.total}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <SectionHeading kicker="روابط هذه النسخة" title="أرسلي الرابط الصحيح للجهة الصحيحة" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl border-[3px] border-palm bg-palm/8 p-5">
          <p className="font-display text-sm font-extrabold text-palm">المشاهدة والتنفيذ</p>
          <p className="mt-1.5 text-sm text-ink-soft">للفئة المستهدفة — بلا أدوات تعديل.</p>
          <code dir="ltr" className="mt-3 block overflow-x-auto rounded-lg bg-sand p-3 text-[12px] font-bold text-ink-soft">
            {viewPath}
          </code>
        </div>
        <div className="rounded-3xl border-[3px] border-coral bg-coral/8 p-5">
          <p className="font-display text-sm font-extrabold text-coral">التعديل الخاص</p>
          <p className="mt-1.5 text-sm text-ink-soft">يبقى عندكِ — لا ترسلينه مع التنفيذ.</p>
          <code dir="ltr" className="mt-3 block overflow-x-auto rounded-lg bg-sand p-3 text-[12px] font-bold text-ink-soft">
            /copy/{data.slug}/edit?t=•••••
          </code>
        </div>
      </div>
    </div>
  );
}
