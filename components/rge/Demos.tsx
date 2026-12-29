"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { demoImages } from "./demoImages";

/**
 * Demos que MUESTRAN la web del oficio (corrección 2026-12-29).
 * Mauricio: "no entiendo que estas mostrando aca" ante tarjetas de
 * texto vacías. Ahora cada demo es la mini-web animada real: foto
 * protagonista del oficio a sangre completa con zoom lento, barra
 * de navegación, titular, oferta y botón WhatsApp. Sin nombres de
 * empresas prospecto.
 */

const demos = [
  {
    trade: "Clínica dental",
    img: demoImages.dental,
    alt: "Paciente sonriendo en clínica dental luminosa",
    headline: "Tu sonrisa nueva empieza con evaluación gratis",
    offer: "Implantes con financiamiento · Limpieza $55",
    cta: "Reservar por WhatsApp",
    accent: "bg-[#0e7c86]",
    phrase: "Citas sin llamadas",
  },
  {
    trade: "Techos / Roofing",
    img: demoImages.roofing,
    alt: "Casa de tejas en Miami al atardecer",
    headline: "La tormenta no espera. Tu techo tampoco",
    offer: "Estimado gratis en 24 horas",
    cta: "Pedir estimado",
    accent: "bg-[#c46a12]",
    phrase: "Tu techo, en Google",
  },
  {
    trade: "Aire acondicionado",
    img: demoImages.hvac,
    alt: "Técnico reparando unidad de aire acondicionado",
    headline: "Son las 2 a.m. y el aire dejó de enfriar",
    offer: "Servicio 24/7 en Miami y Hialeah",
    cta: "Pedir servicio",
    accent: "bg-[#1450c8]",
    phrase: "Clientes 24/7",
  },
  {
    trade: "Mudanzas",
    img: demoImages.mudanzas,
    alt: "Equipo de mudanzas cargando cajas en el camión",
    headline: "¿Te mudas este fin de semana?",
    offer: "Cotización en minutos, sin llamadas",
    cta: "Cotizar mi mudanza",
    accent: "bg-black",
    phrase: "Cotizaciones solas",
  },
  {
    trade: "Belleza / Spa",
    img: demoImages.belleza,
    alt: "Salón de belleza premium con espejos dorados",
    headline: "Tu cita de belleza, a un toque",
    offer: "Reserva por WhatsApp en segundos",
    cta: "Reservar mi cita",
    accent: "bg-[#b08d57]",
    phrase: "Reservas a un toque",
  },
];

export default function Demos() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % demos.length), 3000);
    return () => clearInterval(id);
  }, []);
  return (
    <section id="demos" className="bg-ink py-24 lg:py-32">
      <div className="container-px mx-auto w-full max-w-[1600px]">
        <p className="text-xs font-bold uppercase tracking-[0.34em] text-gold">
          Demos animadas reales
        </p>
        <h2 className="mt-5 max-w-4xl text-[clamp(2.6rem,6vw,5.5rem)] font-black leading-[0.95] tracking-tight text-paper">
          Así se ve una página que vende.
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-bone">
          Cinco negocios de Miami, cinco páginas hechas antes de cobrar un
          peso. La tuya se construye igual: con tu marca, tus servicios y tu
          WhatsApp agendando solo.
        </p>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
          {demos.map((d, i) => (
            <motion.article
              key={d.trade}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group"
              onMouseEnter={() => setActive(i)}
            >
              <div
                className={`overflow-hidden rounded-[1.8rem] bg-white text-[#101418] shadow-2xl transition-all duration-700 ${
                  active === i
                    ? "-translate-y-3 shadow-[0_36px_80px_rgba(176,141,87,0.45)] ring-2 ring-gold"
                    : "opacity-90"
                }`}
              >
                {/* Barra de la web */}
                <div className="flex items-center justify-between px-5 py-3">
                  <span className="text-[11px] font-black uppercase tracking-[0.22em]">
                    {d.trade}
                  </span>
                  <span className={`rounded-full px-3 py-1 text-[11px] font-bold text-white ${d.accent}`}>
                    Reservar
                  </span>
                </div>
                {/* Foto protagonista del oficio */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={d.img}
                    alt={d.alt}
                    className={`h-full w-full object-cover transition-transform duration-[4000ms] ease-out ${
                      active === i ? "scale-110" : "scale-100"
                    }`}
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                    {d.phrase}
                  </span>
                </div>
                {/* Titular + oferta + WhatsApp */}
                <div className="p-5">
                  <h3 className="text-[1.45rem] font-black leading-[1.05] tracking-tight">
                    {d.headline}
                  </h3>
                  <p className="mt-2 text-sm font-semibold leading-5 opacity-70">
                    {d.offer}
                  </p>
                  <span className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#25d366] px-5 py-3 text-sm font-black text-[#07301a]">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.1Z" />
                    </svg>
                    {d.cta}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start gap-5 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-2xl text-2xl font-bold leading-9 text-paper">
            ¿Quieres ver la tuya hecha? Piloto de atención por WhatsApp{" "}
            <span className="text-gold">$299 / 30 días</span>, sin permanencia.
          </p>
          <a
            href="https://wa.me/17866041733?text=MARCA"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-14 shrink-0 items-center justify-center rounded-full bg-gold px-10 py-4 text-base font-bold text-black transition hover:scale-105"
          >
            Escribe MARCA
          </a>
        </div>
      </div>
    </section>
  );
}
