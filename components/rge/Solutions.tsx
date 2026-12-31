"use client";

import { useTr } from "@/components/i18n/Lang";
import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { demos } from "@/lib/demos";
import ScrollFlow from "@/components/rge/ScrollFlow";

/**
 * Sistemas que Real Group construye para el negocio del cliente.
 * Sigue a UN cliente de principio a fin y luego muestra cada módulo.
 * Todas las pantallas son ilustrativas: nombres y cifras de ejemplo.
 */

const WA = "https://wa.me/17866041733?text=";

const solutions = [
  { title: "Clientes (CRM)", line: "No se te pierde ningún interesado.", rows: [["Nuevo", "4"], ["Cotizado", "7"], ["Ganado", "3"]] },
  { title: "Cotizaciones y cobros", line: "Envías el precio y te pagan en línea.", rows: [["Cotización #104", "Enviada"], ["Anticipo", "Pagado"], ["Saldo", "Pendiente"]] },
  { title: "Agenda y WhatsApp", line: "Te agendan aunque estés ocupado.", rows: [["9:00", "Confirmada"], ["11:30", "Confirmada"], ["3:00", "Por confirmar"]] },
  { title: "Trabajos y rutas", line: "Sabes dónde está tu equipo y qué falta.", rows: [["Equipo 1", "En camino"], ["Equipo 2", "En obra"], ["Equipo 3", "Terminado"]] },
  { title: "Portal del cliente", line: "Tu cliente ve su proyecto sin llamarte.", rows: [["Planos", "Aprobados"], ["Avance", "60%"], ["Fotos", "12 nuevas"]] },
  { title: "Soporte", line: "Cada reclamo tiene dueño y fecha.", rows: [["Garantía", "Asignado"], ["Cambio de cita", "Resuelto"], ["Factura", "En revisión"]] },
];

const connects = ["WhatsApp", "Gmail", "Google Calendar", "Stripe", "QuickBooks", "Google Business"];

export default function Solutions() {
  const tr = useTr();
  const reduce = useReducedMotion();

  return (
    <section id="demos" className="overflow-x-clip bg-ink py-24 lg:py-32">
      <div className="container-px mx-auto w-full max-w-content">
        <p className="text-xs font-bold uppercase tracking-[0.34em] text-gold">{tr("Sistemas para tu negocio")}</p>
        <h2 className="mt-5 max-w-4xl text-display-lg font-black text-paper">{tr("Del primer mensaje al trabajo cobrado.")}</h2>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-bone">
          {tr("Tu web, tu WhatsApp y tus clientes en un solo sistema, construido alrededor de tu forma de trabajar. Sigue a un cliente de principio a fin.")}
        </p>
      </div>

      <ScrollFlow />

      <div className="container-px mx-auto w-full max-w-content">
        <h3 className="mt-16 max-w-3xl text-3xl font-black leading-tight text-paper sm:text-4xl">{tr("Empieza por lo que más te duele. Suma el resto cuando lo necesites.")}</h3>
        <div className="relative mt-10">
          {/* luz dorada en movimiento detrás del vidrio */}
          <div aria-hidden className="pointer-events-none absolute -inset-x-10 -inset-y-16 overflow-hidden [mask-image:radial-gradient(closest-side,black,transparent)]">
            {[
              "left-[-10%] top-[8%] h-40 w-[75%] -rotate-12",
              "right-[-10%] top-[46%] h-52 w-[70%] rotate-12",
              "left-[20%] bottom-[4%] h-32 w-[60%] -rotate-6",
            ].map((c, i) => (
              <motion.span
                key={c}
                animate={reduce ? undefined : { x: [0, i % 2 ? -120 : 140, 0], y: [0, i % 2 ? 60 : -50, 0] }}
                transition={{ duration: 11 + i * 3, repeat: Infinity, ease: "easeInOut" }}
                className={`absolute rounded-[100%] bg-gradient-to-r from-transparent via-gold to-transparent opacity-90 blur-3xl ${c}`}
              />
            ))}
          </div>
          <ul className="relative grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {solutions.map((s) => (
              <li key={s.title}>
                <a
                  href={WA + encodeURIComponent(`${tr("Hola, quiero ver la solución:")} ${tr(s.title)}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onPointerMove={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
                    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
                  }}
                  className="group relative block h-full overflow-hidden rounded-3xl border border-white/15 bg-black/30 p-6 text-paper backdrop-blur-2xl transition duration-300 hover:-translate-y-2 hover:border-gold/70"
                >
                  <span aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(260px_at_var(--x,50%)_var(--y,0%),rgba(176,141,87,.28),transparent)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="relative block text-2xl font-black">{tr(s.title)}</span>
                  <span className="relative mt-1 block text-sm text-bone">{tr(s.line)}</span>
                  <span aria-hidden className="relative mt-5 block">
                    {s.rows.map(([a, b]) => (
                      <span key={a} className="flex items-center justify-between gap-3 border-t border-white/10 py-2.5 text-sm">
                        <span className="font-semibold">{tr(a)}</span>
                        <span className="rounded-full border border-gold/40 px-3 py-0.5 text-xs font-bold text-gold">{tr(b)}</span>
                      </span>
                    ))}
                  </span>
                  <span className="relative mt-5 inline-block rounded-full bg-paper px-5 py-2.5 text-sm font-bold text-ink transition group-hover:bg-gold">
                    {tr("Quiero verlo para mi negocio")}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 border-y border-line py-8">
          <p className="text-sm font-bold text-paper">{tr("Lo conectamos con las herramientas que ya usas")}</p>
          <ul className="mt-4 flex flex-wrap gap-x-10 gap-y-3 text-lg font-bold text-bone">
            {connects.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-3xl">
            <p className="text-2xl font-bold leading-9 text-paper">
              {tr("Piloto de atención por WhatsApp:")} <span className="text-gold">{tr("$299 por 30 días")}</span>, {tr("sin permanencia.")}
            </p>
            <p className="mt-4 leading-7 text-bone">
              {tr("Acordamos por escrito qué mensajes se contestan y qué queda registrado. Si no se cumple en esos 30 días, te devolvemos los $299. Si continúas, se descuentan de tu instalación. No prometemos ventas. El sistema completo se cotiza según lo que necesites.")}
            </p>
          </div>
          <a
            href={WA + "MARCA"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-14 items-center justify-center bg-gold px-10 py-4 font-bold text-black transition hover:scale-105"
          >
            {tr("Quiero ver mi sistema")}
          </a>
        </div>

        <nav aria-label={tr("Ejemplos de páginas web")} className="mt-14 text-sm text-bone">
          <span className="font-bold text-paper">{tr("Ejemplos de páginas web por oficio:")} </span>
          {demos.map((x) => (
            <Link key={x.slug} href={`/demos/${x.slug}`} className="ml-4 inline-flex min-h-11 items-center underline hover:text-gold">
              {tr(x.trade)}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
