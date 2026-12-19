"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Gem } from "@/components/brand";

/**
 * لا صوت في هذه المنصة إطلاقاً:
 * حُذف النطق (`SpeechSynthesis`)، وأصوات الواجهة (`WebAudio`)، وكل أزرار الاستماع.
 * بقيت هذه السياقة لإدارة الجواهر والاحتفال البصري فقط.
 */

type Burst = { id: number; msg: string; reward: number } | null;

type KanzCtx = {
  gems: number;
  addGems: (n: number) => void;
  celebrate: (msg?: string, gems?: number) => void;
  burst: Burst;
  /** يربط مصبّاً خارجياً لتسجيل الجواهر في قاعدة البيانات */
  setSink: (fn?: (total: number, delta: number) => void) => void;
  /** استرجاع جواهر محفوظة على الخادم لهذا الطالب */
  restoreGems: (total: number) => void;
};

const Ctx = createContext<KanzCtx | null>(null);

const GEMS_KEY = "kanz:gems";

export function KanzProvider({ children }: { children: React.ReactNode }) {
  const [gems, setGems] = useState(0);
  const [burst, setBurst] = useState<Burst>(null);
  const timers = useRef<number[]>([]);
  const sinkRef = useRef<((total: number, delta: number) => void) | undefined>(undefined);

  useEffect(() => {
    try {
      const g = localStorage.getItem(GEMS_KEY);
      if (g) setGems(Number(g) || 0);
    } catch {
      /* ignore */
    }
    return () => {
      timers.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const addGems = useCallback((n: number) => {
    setGems((prev) => {
      const next = Math.max(0, prev + n);
      try {
        localStorage.setItem(GEMS_KEY, String(next));
      } catch {
        /* ignore */
      }
      sinkRef.current?.(next, n);
      return next;
    });
  }, []);

  const setSink = useCallback((fn?: (total: number, delta: number) => void) => {
    sinkRef.current = fn;
  }, []);

  const restoreGems = useCallback((total: number) => {
    setGems((prev) => {
      if (total <= prev) return prev;
      try {
        localStorage.setItem(GEMS_KEY, String(total));
      } catch {
        /* ignore */
      }
      return total;
    });
  }, []);

  /** احتفال بصري فقط: جواهر متطايرة ورسالة — بلا أي صوت */
  const celebrate = useCallback(
    (msg = "أحسنتِ!", reward = 3) => {
      addGems(reward);
      setBurst({ id: Date.now(), msg, reward });
      const t = window.setTimeout(() => setBurst(null), 2400);
      timers.current.push(t);
    },
    [addGems]
  );

  const value = useMemo<KanzCtx>(
    () => ({
      gems,
      addGems,
      celebrate,
      burst,
      setSink,
      restoreGems,
    }),
    [gems, addGems, celebrate, burst, setSink, restoreGems]
  );

  return (
    <Ctx.Provider value={value}>
      {children}
      <AnimatePresence>
        {burst && (
          <motion.div
            key={burst.id}
            className="pointer-events-none fixed inset-0 z-[120] grid place-items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,154,43,0.3),rgba(46,32,19,0.4)_70%)]" />
            {Array.from({ length: 22 }).map((_, i) => {
              const angle = (i / 22) * Math.PI * 2;
              const dist = 130 + (i % 5) * 70;
              return (
                <motion.span
                  key={i}
                  className="absolute h-4 w-4 rounded-[3px]"
                  style={{
                    background: ["#D99A2B", "#17A07B", "#178F92", "#E2624B", "#F0C05A"][i % 5],
                    boxShadow: "0 0 16px rgba(255,255,255,.7)",
                  }}
                  initial={{ x: 0, y: 0, scale: 0, opacity: 0, rotate: 0 }}
                  animate={{
                    x: Math.cos(angle) * dist,
                    y: Math.sin(angle) * dist,
                    scale: [0, 1.4, 0.6],
                    opacity: [0, 1, 0],
                    rotate: 420,
                  }}
                  transition={{ duration: 1.6, delay: i * 0.02, ease: "easeOut" }}
                />
              );
            })}
            <motion.div
              className="relative z-10 flex flex-col items-center gap-4 text-center"
              initial={{ scale: 0.4, y: 40, opacity: 0, rotateX: -40 }}
              animate={{ scale: 1, y: 0, opacity: 1, rotateX: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 240, damping: 15 }}
              style={{ perspective: 600 }}
            >
              <motion.div
                animate={{ rotate: [0, -10, 10, 0], y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <Gem size={96} />
              </motion.div>
              <p className="font-display text-4xl font-extrabold text-sand drop-shadow-[0_3px_0_rgba(46,32,19,0.55)] sm:text-6xl">
                {burst.msg}
              </p>
              <p className="rounded-full bg-sand/95 px-5 py-1.5 font-display text-lg font-bold text-palm-dark">
                +{burst.reward} جوهرة إلى خزانة الكنوز
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}

export function useKanz() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useKanz must be used inside KanzProvider");
  return c;
}
