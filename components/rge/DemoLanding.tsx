"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

type Demo = {
  trade: string; img: string; alt: string; headline: string; offer: string; cta: string; services: string[];
};

// Color de marca de cada oficio.
const colors: Record<string, string> = {
  dental: "#2ee6d6", techos: "#ff9d2e", "aire-acondicionado": "#4da3ff", mudanzas: "#ffe14d", belleza: "#e8c48a",
};

export default function DemoLanding({ slug, demo, whatsapp }: { slug: string; demo: Demo; whatsapp: string }) {
  const reduce = useReducedMotion();
  const color = colors[slug] ?? "#2ee6d6";
  const { scrollY } = useScroll();
  const drift = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 90]);
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const },
  });
  const chat = [
    { mine: false, text: `Hola, necesito información: ${demo.services[0].toLowerCase()}` },
    { mine: true, text: "¡Claro! ¿Qué día le queda bien?" },
    { mine: false, text: "El jueves en la tarde" },
    { mine: true, text: "Listo. Jueves 3:00 pm agendado ✓" },
  ];

  return (
    <div lang="es" className="overflow-hidden bg-[#06070a] pt-24 text-white">
      <p className="border-y border-white/10 px-5 py-3 text-center text-sm text-white/70">
        Página de demostración: el negocio, los precios, los horarios y la conversación son de ejemplo.
      </p>

      <section className="relative isolate">
        <motion.div
          aria-hidden
          className="absolute -left-40 top-0 -z-10 h-[34rem] w-[34rem] rounded-full opacity-30 blur-[120px]"
          style={{ background: color }}
          animate={reduce ? undefined : { x: [0, 160, 0], y: [0, 90, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-14">
          <div>
            <motion.p {...rise(0)} className="text-xs font-black uppercase tracking-[0.35em]" style={{ color }}>
              {demo.trade}
            </motion.p>
            <h1 className="mt-6 text-[clamp(2.6rem,5.6vw,5rem)] font-black leading-[0.94] tracking-[-0.04em]">
              {demo.headline.split(" ").map((word, i) => (
                <motion.span key={i} {...rise(0.1 + i * 0.07)} className="mr-[0.22em] inline-block">
                  {word}
                </motion.span>
              ))}
            </h1>
            <motion.p {...rise(0.6)} className="mt-6 text-xl text-white/70">{demo.offer}</motion.p>
            <motion.div {...rise(0.75)} className="mt-9">
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-14 items-center justify-center rounded-full px-9 text-base font-black text-black transition-transform hover:scale-[1.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                style={{ background: color }}
              >
                {demo.cta} →
              </a>
              <p className="mt-3 max-w-md text-sm text-white/60">
                En tu página este botón abre tu WhatsApp. En la demo te comunica con Real Group.
              </p>
            </motion.div>
          </div>

          <motion.div {...rise(0.3)} className="relative pb-28">
            <div className="overflow-hidden rounded-[2rem] border border-white/10">
              <motion.div style={{ y: drift }}>
                <motion.img
                  src={demo.img}
                  alt={demo.alt}
                  className="aspect-[4/5] w-full object-cover lg:aspect-square"
                  initial={reduce ? false : { scale: 1.25 }}
                  animate={{ scale: 1.08 }}
                  transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
                />
              </motion.div>
            </div>
            <div className="absolute bottom-0 left-3 right-3 space-y-2 rounded-3xl border border-white/15 bg-black/70 p-4 backdrop-blur-xl sm:left-auto sm:w-80 lg:-left-10 lg:right-auto">
              {chat.map((m, i) => (
                <motion.p
                  key={m.text}
                  initial={reduce ? false : { opacity: 0, y: 14, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 1.1 + i * 0.9, type: "spring", stiffness: 240, damping: 22 }}
                  className={`w-fit max-w-[85%] rounded-2xl px-3 py-2 text-sm ${m.mine ? "ml-auto bg-[#25d366] text-[#06210f]" : "bg-white/15"}`}
                >
                  {m.text}
                </motion.p>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 pt-8">
        <h2 className="text-sm font-black uppercase tracking-[0.35em] text-white/60">Servicios</h2>
        <ul className="mt-8">
          {demo.services.map((service, i) => (
            <motion.li
              key={service}
              initial={reduce ? false : { opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-baseline gap-6 border-t border-white/10 py-7"
            >
              <span className="text-sm font-bold" style={{ color }}>0{i + 1}</span>
              <span className="text-[clamp(1.6rem,4vw,3.25rem)] font-black tracking-tight">{service}</span>
            </motion.li>
          ))}
        </ul>
        <Link href="/#demos" className="mt-10 inline-flex min-h-11 items-center font-bold underline">
          ← Volver a las demos
        </Link>
      </section>
    </div>
  );
}
