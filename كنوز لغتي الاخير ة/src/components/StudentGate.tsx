"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/** صندوق تسجيل الطالب/الطالبة: الاسم + الصف — بلا أي صوت */
export default function StudentGate({
  classes,
  defaultClass,
  defaultName,
  onRegister,
  schoolName,
}: {
  classes: string[];
  defaultClass?: string | null;
  defaultName?: string | null;
  onRegister: (name: string, className: string) => void;
  schoolName: string;
}) {
  const [name, setName] = useState(defaultName ?? "");
  const [cls, setCls] = useState(defaultClass ?? classes[0]);
  const [err, setErr] = useState<string | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const t = window.setTimeout(() => nameRef.current?.focus(), 400);
    return () => window.clearTimeout(t);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErr("اكتبي اسمك أولاً يا نجمتي");
      nameRef.current?.focus();
      return;
    }
    setErr(null);
    onRegister(name.trim(), cls);
  };

  return (
    <motion.form
      onSubmit={submit}
      initial={{ opacity: 0, y: 24, rotate: -1 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ type: "spring", stiffness: 90, damping: 14 }}
      className="torn paper relative p-6 shadow-[0_24px_50px_-28px_rgba(46,32,19,0.8)] sm:p-8"
    >
      <span className="tape" aria-hidden="true" />
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="font-display text-xs font-extrabold tracking-[0.28em] text-palm">قبل أن نبدأ</span>
          <h2 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">سجّلي اسمك وصفّك</h2>
          <p className="mt-1.5 text-sm text-ink-soft">
            {schoolName} — لتُحفظ جواهرك في سجل هذه النسخة وتشاهدك معلمتك.
          </p>
        </div>
        <motion.span
          animate={{ y: [0, -8, 0], rotate: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 3.4, ease: "easeInOut" }}
          className="text-5xl"
        >
          🧕
        </motion.span>
      </div>

      <div className="dot-rule my-5" />

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 flex items-center gap-1.5 font-display text-[13px] font-bold text-palm-dark">
            اسم الطالب / الطالبة <span className="text-coral">*</span>
          </span>
          <input
            ref={nameRef}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="اكتبي اسمك هنا… مثال: لمى"
            className="w-full rounded-xl border-[3px] border-ink/15 bg-sand-2/70 px-4 py-3.5 text-lg font-bold text-ink outline-none transition placeholder:font-normal placeholder:text-ink/35 focus:border-palm focus:bg-sand"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 flex items-center gap-1.5 font-display text-[13px] font-bold text-palm-dark">
            الصف أو الشعبة <span className="text-coral">*</span>
          </span>
          <select
            value={cls}
            onChange={(e) => setCls(e.target.value)}
            className="w-full rounded-xl border-[3px] border-ink/15 bg-sand-2/70 px-4 py-3.5 text-[15px] font-bold text-ink outline-none transition focus:border-palm focus:bg-sand"
          >
            {classes.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
      </div>

      {err && (
        <motion.p
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 rounded-xl border-2 border-coral/40 bg-coral/10 px-4 py-3 text-sm font-bold text-coral"
        >
          {err}
        </motion.p>
      )}

      <button
        type="submit"
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-palm px-6 py-4 font-display text-lg font-extrabold text-sand shadow-[0_5px_0_var(--color-palm-dark)] transition hover:-translate-y-0.5 active:translate-y-1 sm:w-auto"
      >
        ابدئي رحلة الكنز 🗝️
      </button>
    </motion.form>
  );
}
