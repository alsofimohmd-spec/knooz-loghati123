"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useKanz } from "@/components/KanzContext";
import { Gem } from "@/components/brand";

/* ═══════════════ مشهد ثلاثي الأبعاد: صندوق كنز يُفتح باللمس ═══════════════ */

type ChestProps = { size?: number; gems?: number };

export function TreasureChest3D({ size = 260, gems = 0 }: ChestProps) {
  const [open, setOpen] = useState(false);
  const { celebrate } = useKanz();

  // دوران المشهد مع حركة المؤشر (parallax)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [16, -16]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-22, 22]), { stiffness: 120, damping: 18 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  const toggle = () => {
    const next = !open;
    setOpen(next);
    
    if (next) {
      
      if (gems > 0) celebrate("صندوق كنوزك مفتوح!", 1);
    }
  };

  const W = size;
  const H = Math.round(size * 0.62);
  const D = Math.round(size * 0.6);
  const lidH = Math.round(H * 0.52);

  return (
    <div
      className="relative mx-auto select-none"
      style={{ width: W, height: H + lidH + 90, perspective: 1100 }}
      onPointerMove={onMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="absolute inset-0 grid place-items-end"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
      >
        <button
          onClick={toggle}
          aria-pressed={open}
          aria-label={open ? "أغلقي صندوق الكنز" : "افتحي صندوق الكنز"}
          className="relative cursor-pointer"
          style={{ width: W, height: H + lidH, transformStyle: "preserve-3d" }}
        >
          {/* ظل أرضي */}
          <span
            className="absolute left-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(46,32,19,0.4),transparent_65%)]"
            style={{ width: W * 1.05, height: 26, top: H + lidH - 6, transform: "translate(-50%,0) rotateX(90deg)" }}
          />

          {/* ══ جسم الصندوق (صندوق حقيقي بأربعة جوانب) ══ */}
          <span
            className="absolute overflow-hidden rounded-b-xl border-[3px] border-[#2E2013]"
            style={{
              insetInline: 0,
              top: lidH,
              height: H,
              transform: `translateZ(${D / 2}px)`,
              background: "linear-gradient(180deg,#0F6B4F,#0A4A38)",
              boxShadow: "inset 0 -14px 26px rgba(0,0,0,.35)",
              transformStyle: "preserve-3d",
            }}
          >
            <span className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 bg-gradient-to-b from-[#D99A2B] to-[#B4741A]" />
            <span className="absolute inset-0 opacity-30 [background-image:repeating-linear-gradient(90deg,rgba(0,0,0,.25)_0_6px,transparent_6px_14px)]" />
          </span>

          {/* الجوانب */}
          <span
            className="absolute border-[3px] border-[#2E2013]"
            style={{
              insetInline: 0,
              top: lidH,
              height: H,
              transform: `rotateY(90deg) translateZ(${W / 2}px)`,
              background: "linear-gradient(180deg,#0C5942,#083B2C)",
            }}
          />
          <span
            className="absolute border-[3px] border-[#2E2013]"
            style={{
              insetInline: 0,
              top: lidH,
              height: H,
              transform: `rotateY(-90deg) translateZ(${W / 2}px)`,
              background: "linear-gradient(180deg,#0C5942,#083B2C)",
            }}
          />

          {/* ══ الغطاء: يفتح بمفصلة ══ */}
          <motion.span
            className="absolute"
            style={{
              insetInline: 0,
              top: lidH,
              height: lidH,
              transformOrigin: "top center",
              transformStyle: "preserve-3d",
            }}
            animate={{ rotateX: open ? -104 : 0 }}
            transition={{ type: "spring", stiffness: 90, damping: 12 }}
          >
            <span
              className="absolute inset-0 rounded-t-[40%] border-[3px] border-[#2E2013]"
              style={{
                transform: `translateZ(${D / 2}px)`,
                background: "linear-gradient(180deg,#12835F,#0A4A38)",
                boxShadow: "inset 0 10px 20px rgba(255,255,255,.12)",
              }}
            />
            <span
              className="absolute inset-x-0 top-0 h-4 rounded-full bg-gradient-to-b from-[#F0C05A] to-[#B4741A]"
              style={{ transform: `translateZ(${D / 2 + 1}px)` }}
            />
          </motion.span>

          {/* ══ جواهر تخرج من الصندوق عند الفتح ══ */}
          {open &&
            Array.from({ length: 9 }).map((_, i) => {
              const angle = (i / 9) * Math.PI * 2;
              const dist = 46 + (i % 3) * 34;
              return (
                <motion.span
                  key={i}
                  className="absolute left-1/2 top-[45%]"
                  style={{ transformStyle: "preserve-3d" }}
                  initial={{ x: 0, y: 0, z: 0, scale: 0.3, opacity: 0 }}
                  animate={{
                    x: Math.cos(angle) * dist,
                    y: -40 - (i % 4) * 26,
                    z: 60 + (i % 3) * 40,
                    scale: [0.3, 1.1, 0.9],
                    opacity: [0, 1, 1],
                    rotate: [0, 200],
                  }}
                  transition={{ duration: 1.1, delay: i * 0.05, ease: "easeOut" }}
                >
                  <Gem size={i % 3 === 0 ? 40 : i % 3 === 1 ? 30 : 22} hue={["#D99A2B", "#178F92", "#E2624B"][i % 3]} />
                </motion.span>
              );
            })}

          {/* ══ القفل ══ */}
          <span
            className="absolute left-1/2 z-10 grid place-items-center rounded-md border-[3px] border-[#2E2013] bg-gradient-to-b from-[#F0C05A] to-[#B4741A]"
            style={{ width: 34, height: 42, top: lidH - 14, transform: `translateX(-50%) translateZ(${D / 2 + 8}px)` }}
          >
            <span className="mt-1 block h-3 w-1.5 rounded-b bg-[#2E2013]" />
          </span>
        </button>
      </motion.div>

      {/* توهج أرضي */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(217,154,43,0.35),transparent_70%)] blur-sm" />
    </div>
  );
}

/* ═══════════════ بطاقة تميل بالعمق (3D tilt) ═══════════════ */

export function TiltCard({
  children,
  className = "",
  intensity = 14,
  glare = true,
  as: Tag = motion.div,
}: {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
  glare?: boolean;
  as?: React.ElementType;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [intensity, -intensity]), { stiffness: 180, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-intensity, intensity]), { stiffness: 180, damping: 20 });
  const gx = useTransform(mx, (v: number) => `${70 - v * 40}%`);
  const gy = useTransform(my, (v: number) => `${70 - v * 40}%`);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,.45), transparent 46%)`;

  return (
    <div
      ref={ref}
      className="group/tilt [perspective:900px]"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
    >
      <Tag
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className={`relative ${className}`}
      >
        {glare && (
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
            style={{ background: glareBg }}
          />
        )}
        {children}
      </Tag>
    </div>
  );
}

/* ═══════════════ مدار الجواهر ثلاثي الأبعاد ═══════════════ */

export function GemOrbit({ count = 7, size = 300 }: { count?: number; size?: number }) {
  const [hover, setHover] = useState<number | null>(null);
  

  const items = Array.from({ length: count }, (_, i) => ({
    hue: ["#D99A2B", "#178F92", "#E2624B", "#17A07B", "#F0C05A"][i % 5],
    label: ["حرف", "كلمة", "قراءة", "استماع", "نطق", "ربط", "تركيب"][i % 7],
    gem: 26 + (i % 3) * 8,
  }));

  return (
    <div className="relative mx-auto" style={{ width: size, height: size, perspective: 900 }}>
      <motion.div
        className="absolute inset-0"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      >
        {items.map((it, i) => {
          const angle = (i / count) * 360;
          return (
            <motion.div
              key={i}
              className="absolute left-1/2 top-1/2"
              style={{ transformStyle: "preserve-3d" }}
              animate={{ rotateY: -360 }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            >
              <button
                onMouseEnter={() => {
                  setHover(i);
                  
                  
                }}
                onMouseLeave={() => setHover(null)}
                className="grid place-items-center rounded-full p-2 transition"
                style={{
                  transform: `rotateY(${angle}deg) translateZ(${size / 2 - 20}px)`,
                  transformStyle: "preserve-3d",
                }}
                aria-label={it.label}
              >
                <Gem size={it.gem} hue={it.hue} />
                {hover === i && (
                  <span className="mt-1 rounded-full bg-ink px-2 py-0.5 font-display text-[11px] font-bold text-sand">
                    {it.label}
                  </span>
                )}
              </button>
            </motion.div>
          );
        })}
      </motion.div>
      {/* الحلقة */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-gold/45"
        style={{ width: size - 26, height: size - 26, transform: "translate(-50%,-50%) rotateX(72deg)" }}
      />
    </div>
  );
}
