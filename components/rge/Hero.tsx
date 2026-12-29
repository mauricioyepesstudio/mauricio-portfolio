"use client";

import Image from "next/image";
import { motion } from "framer-motion";

/**
 * Vitrina hero (corrección Mauricio 2026-12-29): en 1 segundo se entiende
 * qué vendemos — página web animada + Google + WhatsApp que agenda sola,
 * piloto $299/30 días. Logo completo real, grande y libre. Sin foto
 * repetida de Mauricio, sin cajas, sin gradiente oscuro total.
 * El teléfono muestra el sistema funcionando: web → Google → WhatsApp.
 */

const rise = {
  hidden: { opacity: 0, y: 48 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: 0.15 + i * 0.14, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

const steps = [
  { label: "1 · Tu web animada", detail: "Se ve así de bien. Vende sola." },
  { label: "2 · Te encuentran en Google", detail: "Apareces cuando buscan lo que vendes." },
  { label: "3 · WhatsApp agenda solo", detail: "Contesta, agenda y confirma. ES/EN, 24/7." },
];

export default function RGEHero() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-0 h-[640px] w-[640px] rounded-full bg-gold/15 blur-[160px]"
      />
      <div className="container-px relative z-10 mx-auto flex min-h-svh w-full max-w-[1600px] flex-col justify-center pb-16 pt-28 lg:pt-32">
        <motion.div custom={0} variants={rise} initial="hidden" animate="show">
          <Image
            src="/brand/rge/rge-lockup-white.png"
            alt="Real Group Entertainment"
            width={347}
            height={114}
            priority
            className="h-auto w-[240px] sm:w-[320px] lg:w-[380px]"
          />
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.34em] text-gold">
            Agencia 360 · Miami
          </p>
        </motion.div>

        <div className="mt-10 grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.h1
              custom={1}
              variants={rise}
              initial="hidden"
              animate="show"
              className="text-[clamp(3.2rem,9vw,8.5rem)] font-black leading-[0.92] tracking-tight text-paper"
            >
              Tu negocio
              <br />
              <span className="text-gold">agenda solo.</span>
            </motion.h1>

            <motion.p
              custom={2}
              variants={rise}
              initial="hidden"
              animate="show"
              className="mt-8 max-w-2xl text-xl font-medium leading-9 text-paper sm:text-2xl sm:leading-10"
            >
              Página web animada + Google + WhatsApp que contesta y agenda
              clientes por ti, en español e inglés, a toda hora.
            </motion.p>

            <motion.p
              custom={3}
              variants={rise}
              initial="hidden"
              animate="show"
              className="mt-6 text-lg font-semibold text-gold"
            >
              Piloto Atención que no duerme: $299 / 30 días, sin permanencia.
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
                className="inline-flex min-h-14 items-center justify-center rounded-full bg-gold px-10 py-4 text-base font-bold text-black transition hover:scale-105"
              >
                Escribe MARCA por WhatsApp
              </a>
              <a
                href="#demos"
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-paper/40 px-10 py-4 text-base font-semibold text-paper transition hover:border-gold hover:text-gold"
              >
                Ver demos animadas ↓
              </a>
            </motion.div>

            <motion.p
              custom={5}
              variants={rise}
              initial="hidden"
              animate="show"
              className="mt-8 text-sm text-bone"
            >
              No te lo describimos: te lo mostramos hecho antes de que pagues.
            </motion.p>
          </div>

          {/* El sistema funcionando, en vivo */}
          <motion.div
            custom={3}
            variants={rise}
            initial="hidden"
            animate="show"
            className="lg:col-span-5"
          >
            <div className="mx-auto w-full max-w-[380px] rounded-[2.6rem] border border-paper/25 bg-black p-3 shadow-[0_40px_120px_rgba(176,141,87,0.25)]">
              <div className="overflow-hidden rounded-[2rem] bg-[#111]">
                <div className="bg-paper px-5 pb-5 pt-6 text-black">
                  <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-gold">
                    Tu web animada
                  </p>
                  <p className="mt-2 text-3xl font-black leading-none">
                    Reserva tu cita
                    <br />
                    en un toque.
                  </p>
                  <span className="mt-4 inline-block rounded-full bg-black px-5 py-2.5 text-sm font-bold text-paper">
                    Reservar por WhatsApp
                  </span>
                </div>
                <div className="space-y-3 px-5 py-5">
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1, duration: 0.6 }}
                    className="max-w-[85%] rounded-2xl rounded-bl-sm bg-[#1f2c34] px-4 py-3 text-[15px] leading-6 text-paper"
                  >
                    Hola, ¿tienen cita para mañana?
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.9, duration: 0.6 }}
                    className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-[#005c4b] px-4 py-3 text-[15px] leading-6 text-paper"
                  >
                    Claro. Mañana 10:30 a.m. ¿Te lo confirmo?
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 2.7, duration: 0.5 }}
                    className="flex items-center gap-2 pt-1 text-base font-bold text-emerald-400"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-400 text-sm font-black text-black">
                      ✓
                    </span>
                    Cita confirmada. Sin llamadas.
                  </motion.div>
                </div>
              </div>
            </div>
            <ul className="mx-auto mt-8 max-w-[420px] space-y-4">
              {steps.map((s) => (
                <li key={s.label} className="border-l-2 border-gold pl-4">
                  <p className="font-bold text-paper">{s.label}</p>
                  <p className="text-sm text-bone">{s.detail}</p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
