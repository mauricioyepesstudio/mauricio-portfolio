"use client";

import Reveal from "./Reveal";
import ClientLogoWall from "./ClientLogoWall";

export default function SelectedClients() {
  return (
    <section className="border-t border-line py-10 md:py-14" id="clients">
      <div className="container-px mx-auto max-w-content">
        <Reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-sans text-2xl font-semibold text-paper md:text-3xl">
              Marcas que ya confiaron. <span className="font-serif italic text-gold">Toca una y mira el caso.</span>
            </h2>
            <p className="text-xs uppercase tracking-[0.25em] text-bone">U.S. · Latin America · 12+ años</p>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <ClientLogoWall />
        </Reveal>
      </div>
    </section>
  );
}
