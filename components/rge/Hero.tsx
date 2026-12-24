"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const line = {
  hidden: { opacity: 0, y: 60 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function RGEHero() {
  return (
    <section className="relative overflow-hidden bg-radial-fade flex items-center ">
      <div className="absolute inset-0 bg-grid-white/[0.02]" />

      <div className="container-px max-w-[1600px] mx-auto w-full relative z-10 pt-32 pb-14 lg:pt-36 lg:pb-16">
        <div className="grid grid-cols-12 gap-y-10 lg:gap-x-20 items-center">
          {/* LEFT */}
          <div className="col-span-12 min-w-0 lg:col-span-6">
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="space-y-8"
            >
              <motion.div variants={line} className="flex items-center gap-4">
                <Image
                  src="/brand/rge/rge-mark-white.png"
                  alt="Real Group Entertainment"
                  width={56}
                  height={62}
                  className="h-12 w-auto shrink-0 sm:h-14"
                />
                <div className="min-w-0">
                  <p className="break-words text-sm uppercase tracking-[0.2em] text-paper">
                    Real Group Entertainment
                  </p>
                  <p className="text-xs text-bone">by Mauricio Yepes</p>
                </div>
              </motion.div>

              <motion.span
                variants={line}
                className="inline-flex max-w-full items-center gap-2 rounded-full border border-line px-4 py-2 text-center text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-bone"
              >
                Miami • 360 Marketing Agency
              </motion.span>

              <motion.h1
                variants={line}
                className="text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-semibold leading-[0.94] tracking-tight text-paper"
              >
                Your brand, content, website and{" "}
                <span className="font-serif italic text-gold">ads</span>. One team.
              </motion.h1>

              <motion.p
                variants={line}
                className="max-w-xl text-base sm:text-lg leading-7 sm:leading-8 text-bone"
              >
                Agencia 360 en Miami. Marca, contenido, web, pauta y atención
                ES/EN que convierte en clientes.
              </motion.p>

              <motion.div
                variants={line}
                className="flex flex-col sm:flex-row gap-4 pt-4"
              >
                <a
                  href="#brief"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-paper px-8 py-4 text-sm font-medium text-black transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  Cotiza tu sistema — brief de 1 minuto
                </a>
                <a
                  href="https://wa.me/17866041733?text=MARCA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-line px-8 py-4 text-sm font-medium text-paper transition hover:border-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  WhatsApp MARCA
                </a>
              </motion.div>
            </motion.div>
          </div>

          {/* RIGHT — Mauricio's photo */}
          <div className="col-span-12 lg:col-span-6 relative flex items-end justify-center lg:justify-end min-h-[260px] sm:min-h-[380px] lg:min-h-[520px]">
            <div className="absolute h-[300px] w-[300px] sm:h-[560px] sm:w-[560px] rounded-full bg-white/5 blur-[140px]" />
            <Image
              src="/images/mauricio.png"
              alt="Mauricio Yepes"
              width={900}
              height={1200}
              priority
              className="relative z-10 w-[220px] sm:w-[300px] md:w-[380px] lg:w-[430px] h-auto object-contain mx-auto"
            />
          </div>

        </div>
      </div>

    </section>
  );
}
