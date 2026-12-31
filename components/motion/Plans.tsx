"use client";

import { useEffect, useRef, useState } from "react";
import { useTr } from "@/components/i18n/Lang";

/** Planes: las tarjetas suben y se apilan al bajar, cada una con su escena. */
const WA = "https://wa.me/17866041733?text=";
const PLANS = [
  { name: "Pieza", price: "Cotización", unit: "por pieza", color: "#f4f2ee", ink: "#14110c", items: ["Publicación, historia o flyer", "Diseño final con su marca", "Archivos listos para publicar"] },
  { name: "Web", price: "Desde $5,000", unit: "por proyecto", color: "#d9b36c", ink: "#14110c", items: ["Diseño UX/UI y desarrollo", "Español e inglés", "Formularios y medición"] },
  { name: "Agencia mensual", price: "Hasta $1,800", unit: "al mes", color: "#171410", ink: "#f4f2ee", items: ["Diseño, foto y video", "Campañas y redes", "IA y automatizaciones"] },
];

export default function Plans() {
  const tr = useTr();
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const [k, setK] = useState([0, 0, 0]);
  useEffect(() => {
    const on = () => setK(refs.current.map((el) => (el ? Math.min(1, Math.max(0, (window.innerHeight - el.getBoundingClientRect().top) / (window.innerHeight * 0.75))) : 0)));
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <section className="bg-ink pb-28 pt-10">
      <h2 className="text-center text-[clamp(2.4rem,6vw,5.5rem)] font-black leading-[0.96] text-paper">{tr("Elija")} <span className="font-serif font-normal italic text-gold">{tr("cómo empezar.")}</span></h2>
      <div className="container-px mx-auto mt-12 max-w-5xl">
        {PLANS.map((p, i) => (
          <div key={p.name} ref={(el) => { refs.current[i] = el; }} className="sticky mb-10 min-h-[60vh]" style={{ top: `${110 + i * 34}px` }}>
            <article className="grid gap-6 overflow-hidden rounded-[36px] border border-white/10 p-8 shadow-[0_-20px_60px_rgba(0,0,0,.55)] md:grid-cols-2 md:p-12" style={{ background: p.color, color: p.ink, transform: `scale(${0.88 + k[i] * 0.12}) rotate(${(1 - k[i]) * (i % 2 ? 3 : -3)}deg)` }}>
              <div>
                <p className="text-xs font-black uppercase tracking-[0.3em] opacity-70">{tr(p.name)}</p>
                <p className="mt-3 text-[clamp(2.4rem,5vw,4.4rem)] font-black leading-none">{tr(p.price)}</p>
                <p className="mt-1 text-sm font-semibold opacity-70">{tr(p.unit)}</p>
                <ul className="mt-6 space-y-2 text-base font-semibold">{p.items.map((t) => <li key={t}>✓ {tr(t)}</li>)}</ul>
                <a href={WA + encodeURIComponent(p.name)} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-12 items-center rounded-full px-7 text-sm font-black" style={{ background: p.ink, color: p.color }}>{tr("Quiero este")} →</a>
              </div>
              <div aria-hidden className="relative min-h-[220px] [perspective:900px]">
                {[0, 1, 2].map((n) => (
                  <span key={n} className="absolute left-1/2 top-1/2 h-32 w-48 rounded-2xl border-2" style={{ borderColor: p.ink, background: n === 2 ? p.ink : "transparent", opacity: 0.25 + n * 0.3, transform: `translate(-50%,-50%) translateY(${(1 - n) * 56 * k[i] + (1 - k[i]) * 90}px) rotateX(58deg) rotateZ(${-45 + (1 - k[i]) * 40}deg)` }} />
                ))}
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
