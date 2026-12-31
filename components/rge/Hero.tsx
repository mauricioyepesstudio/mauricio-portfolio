"use client";

import { useEffect, useState } from "react";
import { useTr } from "@/components/i18n/Lang";
import Portal from "@/components/rge/Portal";

const WA = "https://wa.me/17866041733?text=MARCA";

const LINES = [
  { title: "Diseño que", gold: "se mueve." },
  { title: "Marcas que", gold: "se sienten." },
  { title: "Anuncios que", gold: "detienen." },
  { title: "Producto que", gold: "se antoja." },
  { title: "Tu negocio", gold: "agenda solo." },
];

export default function Hero() {
  const tr = useTr();
  const [line, setLine] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setLine((n) => (n + 1) % LINES.length), 3600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="relative h-svh min-h-[620px] overflow-hidden bg-ink">
      <Portal />

      <div className="container-px relative z-10 mx-auto flex h-full w-full max-w-[1100px] flex-col items-center justify-end pb-10 text-center lg:pb-14">
        <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-gold sm:text-xs">{tr("Agencia 360 · Miami")}</p>
        <h1 className="mt-3 grid text-[clamp(2.7rem,min(6vw,10svh),6rem)] font-black leading-[0.95] tracking-tight text-paper lg:mt-4">
          {LINES.map((l, i) => (
            <span
              key={l.gold}
              aria-hidden={i !== line}
              className={`[grid-area:1/1] transition duration-700 ${i === line ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
            >
              {tr(l.title)}
              <br />
              <span className="text-gold">{tr(l.gold)}</span>
            </span>
          ))}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-paper/90 lg:mt-5 lg:text-lg">
          {tr("Marca, web, contenido y automatización que se ven increíbles y traen clientes.")}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3 lg:mt-7">
          <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full bg-gold px-7 py-3 text-sm font-bold text-black transition hover:scale-[1.04] lg:text-base">
            {tr("Escribe MARCA por WhatsApp")}
          </a>
          <a href="#demos" className="inline-flex min-h-12 items-center justify-center rounded-full border border-paper/40 px-7 py-3 text-sm font-semibold text-paper transition hover:border-gold hover:text-gold lg:text-base">
            {tr("Ver cómo funciona ↓")}
          </a>
        </div>
      </div>
    </section>
  );
}
