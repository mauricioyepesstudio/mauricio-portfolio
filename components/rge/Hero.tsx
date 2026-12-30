"use client";

import { useTr } from "@/components/i18n/Lang";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

/**
 * Vitrina hero v2 (referencia Mauricio 2026-12-29, soft-shield stack):
 * piso de animación premium sin copiar — capas suaves con profundidad,
 * parallax con el mouse, tarjetas flotantes que se encienden en secuencia
 * y tipografía protagonista. En 1 segundo: web animada + Google +
 * WhatsApp agenda sola, piloto $299. Logo completo real, grande y libre.
 */

const EASE = [0.16, 1, 0.3, 1] as const;

const rise = {
  hidden: { opacity: 0, y: 56, filter: "blur(8px)" },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.05, delay: 0.12 + i * 0.13, ease: EASE },
  }),
};

const layers = [
  { label: "WEB ANIMADA", detail: "Reserva tu cita en un toque", tone: "#f4f2ee", text: "#0a0a0a" },
  { label: "GOOGLE", detail: "Te encuentran primero", tone: "#e9ddc8", text: "#0a0a0a" },
  { label: "WHATSAPP", detail: "Cita confirmada ✓ Sin llamadas", tone: "#b08d57", text: "#0a0a0a" },
];

const marquee = [
  "Web animada", "Google", "WhatsApp 24/7", "ES / EN", "Agenda sola",
  "Piloto $299", "Marca", "Contenido", "Pauta", "Seguimiento",
];

export default function RGEHero() {
  const tr = useTr();
  const [active, setActive] = useState(0);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 55, damping: 18, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 55, damping: 18, mass: 0.6 });
  const backX = useTransform(sx, (v) => v * -18);
  const backY = useTransform(sy, (v) => v * -12);
  const frontX = useTransform(sx, (v) => v * 26);
  const frontY = useTransform(sy, (v) => v * 16);
  const tiltX = useTransform(sy, (v) => v * -7);
  const tiltY = useTransform(sx, (v) => v * 9);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % layers.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      className="relative overflow-hidden bg-ink"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
    >
      {/* Atmósfera: resplandor dorado + estratos suaves en parallax */}
      <motion.div
        aria-hidden
        style={{ x: backX, y: backY }}
        className="pointer-events-none absolute -right-48 -top-32 h-[760px] w-[760px] rounded-full bg-gold/20 blur-[170px]"
      />
      {/* Ondas de borde a borde, con desvanecido: nunca terminan en un corte */}
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-14 h-[190px] w-full opacity-40 [mask-image:linear-gradient(to_bottom,transparent,black_35%,black_70%,transparent)]"
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        fill="none"
      >
        {[0, 1, 2, 3].map((i) => (
          <motion.path
            key={i}
            d={`M-40 ${300 - i * 52} C 260 ${210 - i * 52}, 500 ${390 - i * 52}, 760 ${300 - i * 52} S 1240 ${215 - i * 52}, 1480 ${295 - i * 52}`}
            stroke={i === 3 ? "#b08d57" : "#3a352c"}
            strokeWidth={i === 3 ? 2 : 24}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.6, delay: 0.3 + i * 0.22, ease: EASE }}
          />
        ))}
      </svg>

      <div className="container-px relative z-10 mx-auto flex min-h-svh w-full max-w-[1600px] flex-col justify-center pb-20 pt-28 lg:pt-32">
        <motion.div custom={0} variants={rise} initial="hidden" animate="show">
          <Image
            src="/brand/rge/rge-lockup-white.png"
            alt="Real Group Entertainment"
            width={347}
            height={114}
            priority
            className="h-auto w-[250px] sm:w-[340px] lg:w-[400px]"
          />
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.34em] text-gold">
            {tr("Agencia 360 · Miami")}
          </p>
        </motion.div>

        <div className="mt-12 grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.h1
              custom={1}
              variants={rise}
              initial="hidden"
              animate="show"
              className="text-[clamp(3.4rem,9.5vw,9rem)] font-black leading-[0.9] tracking-tight text-paper"
            >
              {tr("Tu negocio")}
              <br />
              <span className="text-gold">{tr("agenda solo.")}</span>
            </motion.h1>
            <motion.p
              custom={2}
              variants={rise}
              initial="hidden"
              animate="show"
              className="mt-8 max-w-2xl text-xl font-medium leading-9 text-paper sm:text-2xl sm:leading-10"
            >
              {tr("Página web animada + Google + WhatsApp que contesta y agenda clientes por ti, en español e inglés, a toda hora.")}
            </motion.p>
            <motion.p
              custom={3}
              variants={rise}
              initial="hidden"
              animate="show"
              className="mt-6 text-lg font-semibold text-gold"
            >
              {tr("Piloto Atención que no duerme: $299 / 30 días, sin permanencia.")}
            </motion.p>
            <motion.div
              custom={4}
              variants={rise}
              initial="hidden"
              animate="show"
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <a
                href="https://wa.me/17866041733?text=MARCA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-14 items-center justify-center rounded-full bg-gold px-10 py-4 text-base font-bold text-black transition duration-300 hover:scale-[1.04]"
              >
                {tr("Escribe MARCA por WhatsApp")}
              </a>
              <a
                href="#demos"
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-paper/40 px-10 py-4 text-base font-semibold text-paper transition duration-300 hover:border-gold hover:text-gold"
              >
                {tr("Ver cómo funciona ↓")}
              </a>
            </motion.div>
            <motion.p
              custom={5}
              variants={rise}
              initial="hidden"
              animate="show"
              className="mt-8 text-sm text-bone"
            >
              {tr("No te lo describimos: te lo mostramos hecho antes de que pagues.")}
            </motion.p>
          </div>

          {/* Pila flotante del sistema: web → Google → WhatsApp */}
          <div className="lg:col-span-5" style={{ perspective: 1200 }}>
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.55, ease: EASE }}
              style={{ x: frontX, y: frontY, rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }}
              className="relative mx-auto flex w-full max-w-[440px] flex-col gap-4 pb-14"
            >
              {layers.map((l, i) => {
                const isActive = active === i;
                return (
                  <motion.article
                    key={l.label}
                    animate={{
                      y: isActive ? -6 : 0,
                      scale: isActive ? 1.04 : 0.97,
                      rotate: (i - 1) * 1.2,
                      opacity: 1,
                    }}
                    transition={{ type: "spring", stiffness: 90, damping: 17, mass: 0.9 }}
                    style={{
                      zIndex: isActive ? 30 : 10 + i,
                      background: l.tone,
                      color: l.text,
                      }}
                    className="relative rounded-[2rem] p-7 shadow-[0_50px_110px_rgba(0,0,0,0.55)]"
                  >
                    <p className="text-[11px] font-black uppercase tracking-[0.3em] opacity-60">
                      {i + 1} · {tr(l.label)}
                    </p>
                    <p className="mt-3 text-[clamp(1.55rem,3vw,2.15rem)] font-black leading-[1.02] tracking-tight">
                      {tr(l.detail)}
                    </p>
                    {i === 0 && (
                      <span className="mt-5 inline-block rounded-full bg-black px-5 py-2.5 text-sm font-bold text-paper">
                        {tr("Reservar por WhatsApp")}
                      </span>
                    )}
                    {i === 1 && (
                      <p className="mt-4 text-base font-bold">★★★★★ <span className="opacity-60">{tr("cuando buscan lo que vendes")}</span></p>
                    )}
                    {i === 2 && (
                      <p className="mt-4 text-base font-bold">{tr("Contesta, agenda y confirma. ES/EN, 24/7.")}</p>
                    )}
                  </motion.article>
                );
              })}
              <motion.div
                aria-hidden
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 right-2 z-40 rounded-full bg-paper px-6 py-3 text-sm font-black text-black shadow-2xl"
              >
                {tr("Piloto $299 · 30 días")}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Marquesina de servicios */}
      <div className="relative z-10 overflow-hidden border-t border-paper/10 py-5">
        <motion.div
          className="flex w-max gap-10 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i} className="text-sm font-bold uppercase tracking-[0.24em] text-bone">
              {tr(m)} <span className="ml-10 text-gold">✦</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
