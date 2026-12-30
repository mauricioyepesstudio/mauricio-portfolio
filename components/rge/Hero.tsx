"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useTr } from "@/components/i18n/Lang";

/**
 * Hero a pantalla completa: un muro de trabajo real (piezas y reels) que se
 * mueve solo detrás del texto. Todo nítido: CSS y video, sin canvas ni scroll
 * atrapado. Con movimiento reducido el muro queda quieto.
 */

const WA = "https://wa.me/17866041733?text=MARCA";

// [archivo, ancho/alto] por columna
const COLS: [string, number][][] = [
  [
    [
      "/projects/microbeau/campaigns/01-beauty-in-authenticity/hero/MB- Beauty in Authenticity - Blog 2.png",
      1.0
    ],
    [
      "/projects/resource-living/campaigns/07-get-3-free-estimates-2026/video/kitchen-reel.mp4",
      0.5625
    ],
    [
      "/projects/evenflo/its-raining-gold-ink-campaign/social/posts/evenflo-its-raining-gold-ink-post-1.jpg",
      0.8
    ],
    [
      "/projects/resource-living/campaigns/02-pool-leads/final-2026/social/outdoor-living.jpg",
      1.0
    ]
  ],
  [
    [
      "/projects/resource-living/campaigns/02-pool-leads/social/sep-2026/pools-backyard-post.jpg",
      0.8
    ],
    [
      "/projects/microbeau/beauty-in-authenticity/hero/microbeau-beauty-in-authenticity-hero.jpg",
      1.25
    ],
    [
      "/projects/resource-living/campaigns/07-get-3-free-estimates-2026/video/pavers-reel.mp4",
      0.5625
    ],
    [
      "/projects/evenflo/blonde-to-brunette-campaign/social/posts/evenflo-b2b-social-post-2.jpg",
      0.8
    ]
  ],
  [
    [
      "/projects/resource-living/campaigns/02-pool-leads/final-2026/video/made-for-family.mp4",
      0.5625
    ],
    [
      "/projects/evenflo/campaigns/02-its-raining-gold-ink/hero/Gold-Promotion.png",
      1.25
    ],
    [
      "/projects/microbeau/flux-mini-anniversary/social/posts/microbeau-flux-mini-anniversary-post-3.jpg",
      0.8
    ],
    [
      "/projects/resource-living/campaigns/06-broward-palm-beach-oct-2026/advertising/pavers-a-beautiful-first-impression.jpg",
      0.8
    ]
  ],
  [
    [
      "/projects/microbeau/flux-mini/social/posts/microbeau-flux-mini-post-2.jpg",
      0.8
    ],
    [
      "/projects/microbeau/vertix-pico/video/microbeau-vertix-pico-video.mp4",
      0.5625
    ],
    [
      "/projects/evenflo/blonde-to-brunette-campaign/social/posts/evenflo-b2b-social-post-2.jpg",
      0.8
    ],
    [
      "/projects/microbeau/campaigns/07-mystique-brows-by-jenny-lind-brows/social/Mystique-Brows-By-Jenny-Lind-Brow-Services.png",
      0.6
    ]
  ],
  [
    [
      "/projects/evenflo/campaigns/02-its-raining-gold-ink/hero/Gold-Promotion.png",
      1.25
    ],
    [
      "/projects/resource-living/campaigns/02-pool-leads/social/sep-2026/pools-backyard-post.jpg",
      0.8
    ],
    [
      "/projects/microbeau/campaigns/01-beauty-in-authenticity/hero/MB- Beauty in Authenticity - Blog 2.png",
      1.0
    ],
    [
      "/projects/resource-living/campaigns/02-pool-leads/final-2026/social/outdoor-living.jpg",
      1.0
    ]
  ]
] as [string, number][][];

const LINES = [
  { title: "Diseño que", gold: "se mueve." },
  { title: "Marcas que", gold: "se sienten." },
  { title: "Anuncios que", gold: "detienen." },
  { title: "Producto que", gold: "se antoja." },
  { title: "Tu negocio", gold: "agenda solo." },
];

const SPEED = [46, 58, 40, 54, 48];

function Tile({ src, ratio, play }: { src: string; ratio: number; play: boolean }) {
  return (
    <div className="relative mb-3 overflow-hidden rounded-2xl bg-white/5 lg:mb-4 lg:rounded-3xl" style={{ aspectRatio: ratio }}>
      {src.endsWith(".mp4") ? (
        play && <video src={src} autoPlay muted loop playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <Image src={src} alt="" fill loading="eager" sizes="(max-width: 1023px) 45vw, 24vw" className="object-cover" />
      )}
    </div>
  );
}

export default function Hero() {
  const tr = useTr();
  const [line, setLine] = useState(0);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPlay(true);
    const id = window.setInterval(() => setLine((n) => (n + 1) % LINES.length), 3600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="relative h-svh min-h-[620px] overflow-hidden bg-ink">
      <style>{`@keyframes muro{from{transform:translate3d(0,0,0)}to{transform:translate3d(0,-50%,0)}}
.muro{animation:muro linear infinite}
@media (prefers-reduced-motion:reduce){.muro{animation:none}}`}</style>

      <div aria-hidden className="absolute -inset-x-[12%] -inset-y-[14%] flex -rotate-6 gap-3 lg:-inset-x-[6%] lg:-inset-y-[18%] lg:gap-4">
        {COLS.map((col, i) => (
          <div key={i} className={`min-w-0 flex-1 ${i > 2 ? "hidden lg:block" : ""}`}>
            <div
              className="muro will-change-transform"
              style={{ animationDuration: `${SPEED[i]}s`, animationDirection: i % 2 ? "reverse" : "normal" }}
            >
              {[...col, ...col].map(([src, ratio], n) => (
                <Tile key={n} src={src} ratio={ratio} play={play} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,#0a0a0a_0%,rgba(10,10,10,.95)_34%,rgba(10,10,10,.6)_52%,rgba(10,10,10,0)_72%)] lg:bg-[linear-gradient(to_right,#0a0a0a_0%,rgba(10,10,10,.93)_32%,rgba(10,10,10,.55)_52%,rgba(10,10,10,0)_72%)]" />
      <div aria-hidden className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/90 to-transparent" />

      <div className="container-px relative z-10 mx-auto flex h-full w-full max-w-[1600px] flex-col justify-end pb-10 lg:justify-center lg:pb-0 lg:pt-16">
        <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-gold sm:text-xs">{tr("Agencia 360 · Miami")}</p>
        <h1 className="mt-3 grid text-[clamp(2.7rem,6.6vw,6.6rem)] font-black leading-[0.95] tracking-tight text-paper lg:mt-5">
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
        <p className="mt-4 max-w-xl text-base leading-7 text-paper/90 lg:mt-7 lg:text-xl lg:leading-9">
          {tr("Marca, web, contenido y automatización que se ven increíbles y traen clientes.")}
        </p>
        <div className="mt-6 flex flex-wrap gap-3 lg:mt-9">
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
