"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/**
 * Demos animadas vivas dentro de la vitrina (2026-12-29).
 * Cinco oficios, frase de servicio simple, sin nombres de empresas
 * prospecto. Cada tarjeta es una mini-web animada: titular gigante,
 * oferta concreta y botón de WhatsApp, como la demo real del cliente.
 */

const demos = [
  {
    trade: "Clínica dental",
    headline: "Tu sonrisa nueva empieza con evaluación gratis",
    offer: "Implantes con financiamiento · Limpieza $55",
    cta: "Reservar cita",
    bg: "bg-[#e8f6f7] text-[#07333a]",
    accent: "bg-[#0e7c86] text-white",
    phrase: "Citas sin llamadas",
  },
  {
    trade: "Techos / Roofing",
    headline: "La tormenta no espera. Tu techo tampoco",
    offer: "Estimado gratis en 24 horas",
    cta: "Pedir estimado",
    bg: "bg-[#fdf3e3] text-[#3a2403]",
    accent: "bg-[#c46a12] text-white",
    phrase: "Tu techo, en Google",
  },
  {
    trade: "Aire acondicionado",
    headline: "Son las 2 a.m. y el aire dejó de enfriar",
    offer: "Servicio 24/7 en Miami y Hialeah",
    cta: "Pedir servicio",
    bg: "bg-[#e7f0fe] text-[#0a2a5e]",
    accent: "bg-[#1450c8] text-white",
    phrase: "Clientes 24/7",
  },
  {
    trade: "Mudanzas",
    headline: "¿Te mudas este fin de semana?",
    offer: "Cotización en minutos, sin llamadas",
    cta: "Cotizar mi mudanza",
    bg: "bg-[#fff6d6] text-[#3d2f00]",
    accent: "bg-black text-[#ffd21f]",
    phrase: "Cotizaciones solas",
  },
  {
    trade: "Belleza / Spa",
    headline: "Tu cita de belleza, a un toque",
    offer: "Reserva por WhatsApp en segundos",
    cta: "Reservar mi cita",
    bg: "bg-[#fbf1e6] text-[#4a2c14]",
    accent: "bg-[#b08d57] text-white",
    phrase: "Reservas a un toque",
  },
];

export default function Demos() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % demos.length), 2600);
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
          Cinco negocios de Miami, cinco demos hechas antes de cobrar un peso.
          La tuya se construye igual: con tu marca, tus servicios y tu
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
              className="group" onMouseEnter={() => setActive(i)}
            >
              <div
                className={`flex aspect-[9/16] flex-col justify-between overflow-hidden rounded-[1.8rem] p-6 transition-all duration-700 ${active === i ? "-translate-y-3 shadow-[0_36px_80px_rgba(176,141,87,0.4)] ring-2 ring-gold" : "opacity-80"} ${d.bg}`}
              >
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.26em] opacity-70">
                    {d.trade}
                  </p>
                  <h3 className="mt-4 text-[1.9rem] font-black leading-[1.02] tracking-tight">
                    {d.headline}
                  </h3>
                  <p className="mt-4 text-[15px] font-semibold leading-6 opacity-80">
                    {d.offer}
                  </p>
                </div>
                <span
                  className={`inline-flex w-fit items-center gap-2 rounded-full px-5 py-3 text-sm font-bold ${d.accent}`}
                >
                  {d.cta}
                </span>
              </div>
              <p className="mt-4 text-center text-base font-bold uppercase tracking-[0.18em] text-paper">
                {d.phrase}
              </p>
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
