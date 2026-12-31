"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useTr } from "@/components/i18n/Lang";
import { DESIGNS, Thumb } from "@/components/rge/KitStudio";

/** Las plantillas reales salen de una pila y se abren en abanico al hacer scroll. */

const PICKS = ["restaurante-portada", "salon-arco", "casa-marco", "academia-portada", "agenda-arco", "salon-portada", "casa-portada"]
  .map((key) => DESIGNS.find((d) => d.key === key)!);
const MID = (PICKS.length - 1) / 2;

function Card({ i, p }: { i: number; p: MotionValue<number> }) {
  const tr = useTr();
  const o = i - MID;
  const x = useTransform(p, [0, 0.75], [`${o * 2}%`, `${o * 58}%`]);
  const y = useTransform(p, [0, 0.75], [`${Math.abs(o) * 1}%`, `${Math.abs(o) ** 2 * 3.2}%`]);
  const rotate = useTransform(p, [0, 0.75], [o * 2, o * 7]);
  const rotateY = useTransform(p, [0, 0.75], [0, -o * 9]);
  const scale = useTransform(p, [0, 0.75], [1, 1 - Math.abs(o) * 0.05]);
  const d = PICKS[i];
  return (
    <motion.div style={{ x, y, rotate, rotateY, scale, zIndex: 10 - Math.abs(o) }} className="absolute w-[42vw] max-w-[270px] drop-shadow-[0_30px_40px_rgba(0,0,0,0.7)] sm:w-[24vw]">
      <Thumb
        design={d}
        active={false}
        label={d.niche.copy[d.layout].title}
        onPick={() => document.getElementById("estudio")?.scrollIntoView({ behavior: "smooth" })}
      />
      <span className="sr-only">{tr(d.niche.name)}</span>
    </motion.div>
  );
}

export default function KitFan() {
  const tr = useTr();
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const open = useTransform(scrollYProgress, (v) => (reduce ? 1 : v));
  const glow = useTransform(open, [0, 0.75], [0.25, 0.85]);

  return (
    <div ref={track} className="relative h-[230vh] bg-ink">
      <div className="sticky top-0 flex h-svh flex-col items-center justify-center overflow-hidden">
        <motion.div aria-hidden style={{ opacity: glow }} className="absolute left-1/2 top-1/2 h-[70vh] w-[90vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(201,164,92,.45),transparent)]" />
        <p className="relative z-20 px-5 text-center text-3xl font-black leading-tight text-paper sm:text-5xl">{tr("Un mes de publicaciones en tu mano.")}</p>
        <div className="relative mt-10 flex h-[58vw] w-full items-center justify-center [perspective:1400px] sm:h-[34vw] sm:max-h-[420px]">
          {PICKS.map((d, i) => <Card key={d.key} i={i} p={open} />)}
        </div>
        <p className="relative z-20 mt-10 text-sm font-semibold text-gold">{tr("Toca una para editarla")}</p>
      </div>
    </div>
  );
}
