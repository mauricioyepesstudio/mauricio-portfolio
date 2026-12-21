"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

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
    <section className="relative overflow-hidden bg-radial-fade flex items-center min-h-[100svh] lg:min-h-screen">
      <div className="absolute inset-0 bg-grid-white/[0.02]" />

      <div className="container-px max-w-[1600px] mx-auto w-full relative z-10 pt-36 pb-20 lg:pt-32 lg:pb-20">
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
                Real Group Entertainment is a 360 marketing agency in Miami:
                branding, content, websites, ads, customer care and follow-up
                in English and Spanish.
              </motion.p>

              <motion.div
                variants={line}
                className="flex flex-col sm:flex-row gap-4 pt-4"
              >
                <a
                  href="https://wa.me/17866041733?text=MARCA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-paper px-8 py-4 text-sm font-medium text-black transition hover:scale-105"
                >
                  Escríbenos MARCA — WhatsApp +1 786 604 1733
                </a>
                <a
                  href="#services"
                  className="rounded-full border border-line px-8 py-4 text-sm font-medium text-paper transition hover:border-paper"
                >
                  Our Services
                </a>
              </motion.div>
            </motion.div>
          </div>

          {/* RIGHT — Mauricio's photo */}
          <div className="col-span-12 lg:col-span-6 relative flex items-end justify-center lg:justify-end min-h-[300px] sm:min-h-[480px] lg:min-h-[700px]">
            <div className="absolute h-[300px] w-[300px] sm:h-[560px] sm:w-[560px] rounded-full bg-white/5 blur-[140px]" />
            <Image
              src="/images/mauricio.png"
              alt="Mauricio Yepes"
              width={900}
              height={1200}
              priority
              className="relative z-10 w-[220px] sm:w-[300px] md:w-[380px] lg:w-[520px] h-auto object-contain mx-auto"
            />
          </div>

          {/* STATS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="col-span-12 border-t border-line pt-10"
          >
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
              <div>
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-paper">
                  12+
                </h3>
                <p className="mt-3 text-sm uppercase tracking-[0.3em] text-bone">
                  Years of Experience
                </p>
              </div>
              <div>
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-paper">
                  5
                </h3>
                <p className="mt-3 text-sm uppercase tracking-[0.3em] text-bone">
                  Service Lines: Brand · Content · Web · Ads · Care
                </p>
              </div>
              <div>
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-paper">
                  2
                </h3>
                <p className="mt-3 text-sm uppercase tracking-[0.3em] text-bone">
                  Live In-House Products
                </p>
              </div>
              <div>
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-paper">
                  ES/EN
                </h3>
                <p className="mt-3 text-sm uppercase tracking-[0.3em] text-bone">
                  Customer Care & Follow-Up
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-bone"
      >
        <span className="text-xs uppercase tracking-[0.3em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        >
          <ArrowDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
}
