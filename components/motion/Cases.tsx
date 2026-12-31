"use client";

import { useEffect, useRef, useState } from "react";
import { useTr } from "@/components/i18n/Lang";

/** Casos: al bajar, la tira se desplaza y la pieza central crece hasta llenar la pantalla. */
const P = "/projects";
const CASES = [
  { name: "Resource Living", line: "Campañas que traen solicitudes", src: `${P}/resource-living/campaigns/06-broward-palm-beach-oct-2026/hero/biscayne-bay-living-room-hero.jpg` },
  { name: "Microbeau", line: "Lanzamientos de producto de belleza", src: `${P}/microbeau/vertix-pico/hero/microbeau-vertix-pico-hero.jpg` },
  { name: "Evenflo Colours", line: "Color, empaque y lanzamiento", src: `${P}/evenflo/blonde-to-brunette-campaign/hero/evenflo-b2b-campaign-hero.jpg` },
  { name: "Get Lost", line: "Marca, empaque, web y eventos", src: `${P}/getlost/new-products/hero/getlost-new-products-hero.webp` },
  { name: "Seafood Delight", line: "Empaques y piezas de alimento", src: `${P}/seafood-delight/web/Seafood-Delight-Freshness-Meal-Tilapia-Fillets-Mahi-Mahi-Sea-Bass-Natural-Ingredients-Homemade.jpg` },
];
const opt = (s: string) => `/_next/image?url=${encodeURIComponent(s)}&w=1920&q=85`;
const ease = (v: number) => { const x = Math.min(1, Math.max(0, v)); return x * x * (3 - 2 * x); };

export default function Cases() {
  const tr = useTr();
  const ref = useRef<HTMLElement>(null);
  const [s, set] = useState({ p: 0, w: 1440, h: 900 });

  useEffect(() => {
    const on = () => {
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect();
      set({ p: Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight))), w: window.innerWidth, h: window.innerHeight });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);

  // posición continua: cada caso descansa abierto y entre casos se cierra y avanza
  const x = s.p * (CASES.length - 1 + 0.7) - 0.35;
  const at = Math.round(Math.min(CASES.length - 1, Math.max(0, x)));
  const open = x < -0.3 ? 0 : 1 - ease((Math.abs(x - at) - 0.14) / 0.3);
  const pos = at + Math.sign(x - at) * ease((Math.abs(x - at) - 0.2) / 0.6) * Math.min(1, Math.abs(x - at) * 2) * 0.5;
  const mobile = s.w < 768;
  const cw = mobile ? s.w * 0.62 : s.w * 0.22;
  const ch = mobile ? s.h * 0.46 : s.h * 0.6;
  const gap = mobile ? 14 : 28;

  return (
    <section ref={ref} id="work" className="relative h-[560vh] bg-ink">
      <div className="sticky top-0 h-svh overflow-hidden">
        <p className="absolute inset-x-0 top-24 text-center text-xs font-bold uppercase tracking-[0.4em] text-gold lg:top-28">{tr("Casos")}</p>
        {CASES.map((c, i) => {
          const d = i - pos;
          const near = Math.max(0, 1 - Math.abs(d));
          const grow = i === at ? open : 0;
          const scale = 0.72 + near * 0.28;
          const w = cw * scale + (s.w - cw * scale) * grow;
          const h = ch * scale + (s.h - ch * scale) * grow;
          const cx = s.w / 2 + d * (cw + gap) + Math.sign(d) * open * (i === at ? 0 : s.w * 0.45);
          return (
            <article key={c.name} className="absolute overflow-hidden bg-[#141414]" style={{ width: w, height: h, left: (cx - w / 2) * (1 - grow), top: (s.h - h) / 2, borderRadius: 18 * (1 - grow), zIndex: i === at ? 3 : 1 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={opt(c.src)} alt={c.name} className="h-full w-full object-cover" style={{ transform: `scale(${1.18 - grow * 0.18}) translateX(${d * -4}%)` }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" style={{ opacity: grow }} />
              <div className="container-px absolute inset-x-0 bottom-10" style={{ opacity: ease((grow - 0.6) / 0.4), transform: `translateY(${(1 - grow) * 60}px)` }}>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">{c.name}</p>
                <h3 className="mt-2 max-w-4xl text-[clamp(2rem,5.5vw,5.5rem)] font-black leading-[0.98] text-paper">{tr(c.line)}.</h3>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
