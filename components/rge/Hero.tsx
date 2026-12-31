"use client";

import { useTr } from "@/components/i18n/Lang";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * Hero vivo a pantalla completa: muros de trabajo real nítidos detrás de los
 * textos, que cambian con un barrido dorado y terminan en el WhatsApp que agenda. WebGL propio, sin librerías. Sin WebGL o
 * con movimiento reducido queda una versión estática con la misma información.
 */

const WA = "https://wa.me/17866041733?text=MARCA";

const opt = (src: string) => `/_next/image?url=${encodeURIComponent(src)}&w=1080&q=90`;

const MB = "/projects/microbeau";
const RL = "/projects/resource-living/campaigns";
const EF = "/projects/evenflo";

const mb = [
  `${MB}/campaigns/01-beauty-in-authenticity/hero/MB- Beauty in Authenticity - Blog 2.png`,
  `${MB}/beauty-in-authenticity/hero/microbeau-beauty-in-authenticity-hero.jpg`,
  `${MB}/beauty-in-authenticity/social/stories/microbeau-beauty-in-authenticity-story-1.jpg`,
  `${MB}/campaigns/07-mystique-brows-by-jenny-lind-brows/social/Mystique-Brows-By-Jenny-Lind-Brow-Services.png`,
  `${MB}/flux-mini-anniversary/social/posts/microbeau-flux-mini-anniversary-post-3.jpg`,
  `${MB}/flux-mini/social/posts/microbeau-flux-mini-post-2.jpg`,
];
const rl = [
  `${RL}/02-pool-leads/social/sep-2026/pools-backyard-post.jpg`,
  `${RL}/02-pool-leads/final-2026/social/outdoor-living.jpg`,
  `${RL}/05-broward-palm-beach-meta-campaign/advertising/bathrooms-ad-creative.png`,
  `${RL}/06-broward-palm-beach-oct-2026/advertising/pavers-a-beautiful-first-impression.jpg`,
  `${RL}/06-broward-palm-beach-oct-2026/video/01-pools-poster.jpg`,
  `${RL}/01-ad-sales/hero/resource-living-ad-sales-campaign-hero.png`,
];
const ef = [
  `${EF}/blonde-to-brunette-campaign/social/posts/evenflo-b2b-social-post-2.jpg`,
  `${EF}/campaigns/02-its-raining-gold-ink/hero/Gold-Promotion.png`,
  `${EF}/campaigns/01-blonde-to-brunette-ink/hero/Evenflo-Colours-Blonde2brunette-Hybrid-Formula-REACH-Compliance.png`,
  `${EF}/its-raining-gold-ink-campaign/social/posts/evenflo-its-raining-gold-ink-post-1.jpg`,
  `${EF}/blonde-to-brunette-campaign/logo/evenflo-b2b-logo.jpg`,
];

// Un muro por etapa; el primero mezcla todas las marcas.
const WALLS = [
  [ef[1], rl[1], mb[0], rl[0], ef[0], mb[5], rl[3], mb[2], ef[3], rl[2], mb[4], rl[4]],
  mb,
  rl,
  ef,
];
const COVERS = [mb[1], rl[1], ef[0]];

const STAGES = [
  { tag: "Agencia 360 · Miami", title: "Diseño que", gold: "se mueve.", body: "Marca, web, contenido y automatización que se ven increíbles y traen clientes.", credit: "" },
  { tag: "Marca y campañas", title: "Marcas que", gold: "se sienten.", body: "Identidad, dirección de arte y campañas completas.", credit: "Microbeau" },
  { tag: "Pauta y clientes", title: "Anuncios que", gold: "detienen.", body: "Piezas pensadas para parar el dedo y llevar a WhatsApp.", credit: "Resource Living" },
  { tag: "Producto", title: "Producto que", gold: "se antoja.", body: "Lanzamientos, empaque, redes y email con una sola línea visual.", credit: "Evenflo" },
  { tag: "Automatización", title: "Tu negocio", gold: "agenda solo.", body: "Página web animada + Google + WhatsApp que contesta y agenda clientes por ti, en español e inglés, a toda hora.", credit: "" },
];

const QVS = `
attribute vec2 q; varying vec2 uv;
void main(){ uv = q*vec2(0.5,-0.5) + 0.5; gl_Position = vec4(q, 0.0, 1.0); }`;

const QFS = `
precision highp float; uniform sampler2D a, b; uniform float t, zoom; uniform vec2 tilt; varying vec2 uv;
void main(){
  float edge = uv.x + (uv.y - 0.5)*0.22;
  float x = t*1.5 - 0.25;
  float m = smoothstep(x + 0.012, x - 0.012, edge);
  vec2 c = uv - 0.5;
  vec4 A = texture2D(a, c*(zoom - t*0.04) + 0.5 + tilt);
  vec4 B = texture2D(b, c*(zoom + (1.0 - t)*0.05) + 0.5 + tilt);
  vec3 col = mix(A.rgb, B.rgb, m);
  float live = step(0.001, t)*step(t, 0.999);
  col += vec3(0.95, 0.77, 0.45)*live*(exp(-abs(edge - x)*90.0)*0.85 + exp(-abs(edge - x)*14.0)*0.18);
  gl_FragColor = vec4(col, 1.0);
}`;

// Muro de piezas en columnas, algo inclinado, del tamaño de la pantalla.
function wall(imgs: HTMLImageElement[], w: number, h: number, desk: boolean) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  g.fillStyle = "#0a0a0a";
  g.fillRect(0, 0, w, h);
  g.translate(w / 2, h / 2);
  g.rotate(-0.1);
  g.translate(-w / 2, -h / 2);
  // En computador el muro ocupa solo la derecha, con piezas más pequeñas y enteras; el texto queda sobre fondo limpio.
  const cols = desk ? 4 : w > h ? 5 : 3;
  const cw = desk ? (w * 0.63) / cols : (w * 1.2) / cols;
  const x0 = desk ? w * 0.42 : -w * 0.1;
  const gap = cw * 0.045;
  let n = 0;
  for (let col = 0; col < cols; col++) {
    let y = -h * 0.2 - (col % 2 ? cw * 0.55 : cw * 0.1);
    while (y < h * 1.2) {
      const im = imgs[n++ % imgs.length];
      const th = Math.min(cw * 1.45, Math.max(cw * 0.6, (cw * im.height) / im.width));
      const x = x0 + col * cw;
      const s = Math.max(cw / im.width, th / im.height);
      g.save();
      g.beginPath();
      g.roundRect(x + gap / 2, y + gap / 2, cw - gap, th - gap, cw * 0.06);
      g.clip();
      g.drawImage(im, x + (cw - im.width * s) / 2, y + (th - im.height * s) / 2, im.width * s, im.height * s);
      g.restore();
      y += th;
    }
  }
  return c;
}

function phone(tr: (s: string) => string, w: number, h: number, cx: number, cy: number, ph: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  g.fillStyle = "#0a0a0a";
  g.fillRect(0, 0, w, h);
  const halo = g.createRadialGradient(cx, cy, 0, cx, cy, ph * 0.85);
  halo.addColorStop(0, "rgba(176,141,87,.55)");
  halo.addColorStop(1, "rgba(176,141,87,0)");
  g.fillStyle = halo;
  g.fillRect(0, 0, w, h);
  g.translate(cx, cy);
  g.scale(ph / 1000, ph / 1000);
  g.translate(-400, -500);
  const box = (x: number, y: number, w: number, h: number, r: number, fill: string) => {
    g.fillStyle = fill;
    g.beginPath();
    g.roundRect(x, y, w, h, r);
    g.fill();
  };
  box(150, 0, 500, 1000, 70, "#b08d57");
  box(162, 12, 476, 976, 60, "#111111");
  box(325, 30, 150, 34, 17, "#000000");
  g.textBaseline = "middle";
  g.font = "800 30px system-ui, sans-serif";
  g.fillStyle = "#f4f2ee";
  g.fillText("WhatsApp · 24/7", 205, 120);
  const bubble = (y: number, mine: boolean, lines: string[], fill: string, color: string) => {
    g.font = "700 28px system-ui, sans-serif";
    const w = Math.min(390, Math.max(...lines.map((l) => g.measureText(l).width)) + 48);
    const x = mine ? 612 - w : 188;
    box(x, y, w, lines.length * 40 + 34, 28, fill);
    g.fillStyle = color;
    lines.forEach((l, i) => g.fillText(l, x + 24, y + 38 + i * 40));
  };
  bubble(185, false, [tr("Hola, ¿tienen cita"), tr("el viernes?")], "#2a2a2a", "#f4f2ee");
  bubble(335, true, [tr("¡Claro! Hay 10:00"), tr("y 3:30.")], "#b08d57", "#0a0a0a");
  bubble(485, false, [tr("A las 3:30 📅")], "#2a2a2a", "#f4f2ee");
  bubble(600, true, [tr("Cita confirmada ✓"), tr("Te recuerdo mañana.")], "#b08d57", "#0a0a0a");
  box(205, 800, 390, 130, 34, "#f4f2ee");
  g.textAlign = "center";
  g.fillStyle = "#0a0a0a";
  g.font = "900 36px system-ui, sans-serif";
  g.fillText(tr("Sin llamadas."), 400, 845);
  g.font = "700 24px system-ui, sans-serif";
  g.fillText(tr("Ejemplo de conversación"), 400, 893);
  return c;
}

export default function RGEHero() {
  const tr = useTr();
  const root = useRef<HTMLElement>(null);
  const veil = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const copy = useRef<(HTMLDivElement | null)[]>([]);
  const bar = useRef<(HTMLSpanElement | null)[]>([]);
  const [live, setLive] = useState(true);
  const trRef = useRef(tr);
  const redraw = useRef<(() => void) | null>(null);
  trRef.current = tr;

  useEffect(() => {
    redraw.current?.();
  }, [tr]);

  useEffect(() => {
    const cv = canvas.current!;
    const sec = root.current!;
    const gl = cv.getContext("webgl", { antialias: false, alpha: true, premultipliedAlpha: false });
    if (!gl || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLive(false);
      return;
    }

    let dead = false;
    let raf = 0;
    let vw = cv.clientWidth;
    let vh = cv.clientHeight;
    const quad = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, QVS], [gl.FRAGMENT_SHADER, QFS]] as const) {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      gl.attachShader(quad, sh);
    }
    gl.linkProgram(quad);
    if (!gl.getProgramParameter(quad, gl.LINK_STATUS)) {
      setLive(false);
      return;
    }
    gl.useProgram(quad);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const q = gl.getAttribLocation(quad, "q");
    gl.enableVertexAttribArray(q);
    gl.vertexAttribPointer(q, 2, gl.FLOAT, false, 0, 0);
    const U = (n: string) => gl.getUniformLocation(quad, n);
    gl.uniform1i(U("a"), 0);
    gl.uniform1i(U("b"), 1);

    const stages: (WebGLTexture | undefined)[] = [];
    const texture = (src: HTMLCanvasElement) => {
      const t = gl.createTexture()!;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return t;
    };

    const load = (src: string) =>
      new Promise<HTMLImageElement>((ok, no) => {
        const im = new window.Image();
        im.onload = () => ok(im);
        im.onerror = no;
        im.src = src;
      });

    const loaded = new Map<string, HTMLImageElement>();
    const size = () => {
      const w = Math.round(Math.min(2560, vw * Math.min(window.devicePixelRatio || 1, 2)));
      return [w, Math.round((w * vh) / vw)];
    };
    const put = (i: number, c: HTMLCanvasElement) => {
      if (stages[i]) gl.deleteTexture(stages[i]!);
      stages[i] = texture(c);
    };
    const buildWall = (i: number) => {
      const imgs = WALLS[i].map((x) => loaded.get(x)).filter((x): x is HTMLImageElement => !!x);
      if (imgs.length < WALLS[i].length) return;
      const [w, h] = size();
      put(i, wall(imgs, w, h, vw >= 1024));
    };
    const buildPhone = () => {
      const [w, h] = size();
      const wide = vw >= 900;
      const room = (copy.current[4]?.offsetTop ?? vh * 0.55) - 100;
      const ph = wide ? Math.min(vh * 0.74, vw * 0.55) : Math.max(180, Math.min(vh * 0.5, room));
      const x = wide ? Math.min(vw * 0.72, vw / 2 + 430) : vw / 2;
      const y = wide ? vh * 0.55 : 88 + ph / 2;
      const k = w / vw;
      put(4, phone(trRef.current, w, h, x * k, y * k, ph * k));
    };
    const buildAll = () => {
      WALLS.forEach((_, i) => buildWall(i));
      buildPhone();
    };
    buildAll();
    WALLS.forEach((list, i) =>
      Promise.all(
        list.map((src) =>
          load(opt(src)).then((im) => {
            loaded.set(src, im);
          })
        )
      )
        .then(() => {
          if (!dead) buildWall(i);
        })
        .catch(() => {
          if (i === 0) setLive(false);
        })
    );
    redraw.current = buildPhone;

    let dpr = 1;
    const fit = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = vw * dpr;
      cv.height = vh * dpr;
      gl.viewport(0, 0, cv.width, cv.height);
    };
    fit();
    let timer = 0;
    const resize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (cv.clientWidth === vw && cv.clientHeight === vh) return;
        vw = cv.clientWidth;
        vh = cv.clientHeight;
        fit();
        buildAll();
      }, 250);
    };
    window.addEventListener("resize", resize);

    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
    const move = (e: PointerEvent) => {
      tilt.tx = (e.clientX / vw - 0.5) * 0.016;
      tilt.ty = (e.clientY / vh - 0.5) * 0.012;
    };
    sec.addEventListener("pointermove", move);

    let smooth = 0;
    const last = STAGES.length - 1;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const r = sec.getBoundingClientRect();
      if (r.bottom < 0) return;
      const target = Math.min(last, Math.max(0, (-r.top / Math.max(1, r.height - vh)) * last));
      smooth += (target - smooth) * 0.09;
      const seg = Math.min(last - 1, Math.floor(smooth));
      // cada etapa descansa un momento antes de transformarse
      const t = Math.min(1, Math.max(0, (smooth - seg - 0.2) / 0.6));
      const near = Math.round(smooth);

      copy.current.forEach((el, i) => {
        if (!el) return;
        const o = Math.max(0, 1 - Math.abs(smooth - i) * 2.4);
        el.style.opacity = String(Math.min(1, o * 1.5));
        el.style.transform = `translateY(${(i - smooth) * 60}px)`;
        el.style.visibility = o > 0 ? "visible" : "hidden";
        el.style.pointerEvents = i === near ? "auto" : "none";
      });
      bar.current.forEach((el, i) => {
        if (el) el.style.background = i === near ? "#b08d57" : "rgba(244,242,238,.2)";
      });

      const A = stages[seg];
      const B = stages[seg + 1] ?? A;
      if (veil.current) veil.current.style.opacity = String(vw >= 900 ? 1 : Math.min(1, Math.max(0, 4 - smooth)));
      if (!A || !B) return;
      tilt.x += (tilt.tx - tilt.x) * 0.06;
      tilt.y += (tilt.ty - tilt.y) * 0.06;
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, B);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, A);
      gl.uniform1f(U("t"), t);
      gl.uniform1f(U("zoom"), 0.95);
      gl.uniform2f(U("tilt"), tilt.x, tilt.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      dead = true;
      redraw.current = null;
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      window.removeEventListener("resize", resize);
      sec.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <section ref={root} className="relative bg-ink" style={{ height: live ? "500vh" : "auto" }}>
      <div className={live ? "sticky top-0 h-svh overflow-hidden" : "relative overflow-hidden pt-28"}>
        <canvas ref={canvas} aria-hidden className={live ? "absolute inset-0 h-full w-full" : "hidden"} />
        {live && (
          <div ref={veil} aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(10,10,10,.97)_0%,rgba(10,10,10,.9)_40%,rgba(10,10,10,.2)_68%,rgba(10,10,10,.4)_100%)] lg:bg-[linear-gradient(to_bottom,rgba(10,10,10,.96)_0px,rgba(10,10,10,.85)_70px,rgba(10,10,10,0)_150px),linear-gradient(to_right,#0a0a0a_0%,#0a0a0a_37%,rgba(10,10,10,0)_48%)]" />
        )}

        <div className={`container-px pointer-events-none relative z-10 mx-auto w-full max-w-[1600px] ${live ? "h-full" : ""}`}>
          {STAGES.map((s, i) => {
            const Title = i === 0 ? "h1" : "h2";
            return (
              <div
                key={s.gold}
                ref={(el) => { copy.current[i] = el; }}
                style={live && i > 0 ? { opacity: 0, visibility: "hidden" } : undefined}
                className={
                  live
                    ? "absolute inset-x-6 bottom-10 sm:inset-x-10 lg:bottom-auto lg:right-auto lg:top-1/2 lg:-mt-[210px] lg:max-w-[34%]"
                    : "pointer-events-auto max-w-2xl py-10"
                }
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-gold sm:text-xs">{tr(s.tag)}</p>
                <Title className="mt-3 text-[clamp(2.6rem,6.6vw,6.6rem)] lg:text-[clamp(2.8rem,4.3vw,5.4rem)] font-black leading-[0.95] tracking-tight text-paper lg:mt-5">
                  {tr(s.title)}
                  <br />
                  <span className="text-gold">{tr(s.gold)}</span>
                </Title>
                <p className={`mt-4 max-w-xl text-base leading-7 text-paper/85 lg:mt-7 lg:text-xl lg:leading-9${live && i === 4 ? " max-sm:hidden" : ""}`}>{tr(s.body)}</p>
                {s.credit && (
                  <p className="mt-3 text-xs uppercase tracking-[0.24em] text-bone">
                    {tr("Trabajo real")} · {s.credit}
                  </p>
                )}
                {i === 4 && (
                  <p className="mt-3 text-sm font-semibold text-gold lg:text-lg">
                    {tr("Piloto Atención que no duerme: $299 / 30 días, sin permanencia.")}
                  </p>
                )}
                {(i === 0 || i === 4) && (
                  <div className="pointer-events-auto mt-6 flex flex-wrap gap-3 lg:mt-9">
                    <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full bg-gold px-7 py-3 text-sm font-bold text-black transition hover:scale-[1.04] lg:text-base">
                      {tr("Escribe MARCA por WhatsApp")}
                    </a>
                    <a href="#demos" className="inline-flex min-h-12 items-center justify-center rounded-full border border-paper/40 px-7 py-3 text-sm font-semibold text-paper transition hover:border-gold hover:text-gold lg:text-base">
                      {tr("Ver cómo funciona ↓")}
                    </a>
                  </div>
                )}
                {!live && s.credit && (
                  <Image src={COVERS[i - 1]} alt={s.credit} width={600} height={750} className="mt-6 h-auto w-full max-w-sm rounded-3xl" />
                )}
              </div>
            );
          })}
        </div>

        {live && (
          <div aria-hidden className="pointer-events-none absolute right-3 top-1/2 z-10 flex -translate-y-1/2 flex-col gap-2 sm:right-6">
            {STAGES.map((s, i) => (
              <span key={s.gold} ref={(el) => { bar.current[i] = el; }} className="h-7 w-[3px] rounded-full bg-paper/20" />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
