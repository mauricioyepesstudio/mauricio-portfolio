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

// Siluetas de simple-icons (CC0); las marcas son de sus dueños.
const connects = [
  { name: "WhatsApp", d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" },
  { name: "Gmail", d: "M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" },
  { name: "Google Calendar", d: "M18.316 5.684H24v12.632h-5.684V5.684zM5.684 24h12.632v-5.684H5.684V24zM18.316 5.684V0H1.895A1.894 1.894 0 0 0 0 1.895v16.421h5.684V5.684h12.632zm-7.207 6.25v-.065c.272-.144.5-.349.687-.617s.279-.595.279-.982c0-.379-.099-.72-.3-1.025a2.05 2.05 0 0 0-.832-.714 2.703 2.703 0 0 0-1.197-.257c-.6 0-1.094.156-1.481.467-.386.311-.65.671-.793 1.078l1.085.452c.086-.249.224-.461.413-.633.189-.172.445-.257.767-.257.33 0 .602.088.816.264a.86.86 0 0 1 .322.703c0 .33-.12.589-.36.778-.24.19-.535.284-.886.284h-.567v1.085h.633c.407 0 .748.109 1.02.327.272.218.407.499.407.843 0 .336-.129.614-.387.832s-.565.327-.924.327c-.351 0-.651-.103-.897-.311-.248-.208-.422-.502-.521-.881l-1.096.452c.178.616.505 1.082.977 1.401.472.319.984.478 1.538.477a2.84 2.84 0 0 0 1.293-.291c.382-.193.684-.458.902-.794.218-.336.327-.72.327-1.149 0-.429-.115-.797-.344-1.105a2.067 2.067 0 0 0-.881-.689zm2.093-1.931l.602.913L15 10.045v5.744h1.187V8.446h-.827l-2.158 1.557zM22.105 0h-3.289v5.184H24V1.895A1.894 1.894 0 0 0 22.105 0zm-3.289 23.5l4.684-4.684h-4.684V23.5zM0 22.105C0 23.152.848 24 1.895 24h3.289v-5.184H0v3.289z" },
  { name: "Stripe", d: "M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.594-7.305h.003z" },
  { name: "QuickBooks", d: "M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm.642 4.1335c.9554 0 1.7296.776 1.7296 1.7332v9.0667h1.6c1.614 0 2.9275-1.3156 2.9275-2.933 0-1.6173-1.3136-2.9333-2.9276-2.9333h-.6654V7.3334h.6654c2.5722 0 4.6577 2.0897 4.6577 4.667 0 2.5774-2.0855 4.6666-4.6577 4.6666H12.642zM7.9837 7.333h3.3291v12.533c-.9555 0-1.73-.7759-1.73-1.7332V9.0662H7.9837c-1.6146 0-2.9277 1.316-2.9277 2.9334 0 1.6175 1.3131 2.9333 2.9277 2.9333h.6654v1.7332h-.6654c-2.5725 0-4.6577-2.0892-4.6577-4.6665 0-2.5771 2.0852-4.6666 4.6577-4.6666Z" },
  { name: "Google Business", d: "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" },
];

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
          <ul className="mt-6 grid grid-cols-3 gap-x-4 gap-y-8 lg:grid-cols-6">
            {connects.map((c) => (
              <li key={c.name} className="flex flex-col items-center gap-3 text-center">
                <svg aria-hidden viewBox="0 0 24 24" className="h-10 w-10 fill-white">
                  <path d={c.d} />
                </svg>
                <span className="text-xs font-semibold text-bone">{c.name}</span>
              </li>
            ))}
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
