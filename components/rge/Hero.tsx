"use client";

import { useTr } from "@/components/i18n/Lang";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * Hero vivo: miles de partículas forman el logo, reaccionan al puntero y al
 * bajar se convierten en trabajo real y en el WhatsApp que agenda. WebGL
 * propio, sin librerías. Sin WebGL o con movimiento reducido queda una
 * versión estática con la misma información.
 */

const WA = "https://wa.me/17866041733?text=MARCA";

const opt = (src: string) => `/_next/image?url=${encodeURIComponent(src)}&w=1080&q=85`;

const ART = [
  opt("/projects/microbeau/campaigns/01-beauty-in-authenticity/hero/MB- Beauty in Authenticity - Blog 2.png"),
  opt("/projects/resource-living/campaigns/02-pool-leads/social/sep-2026/pools-backyard-post.jpg"),
  opt("/projects/evenflo/blonde-to-brunette-campaign/social/posts/evenflo-b2b-social-post-2.jpg"),
];

const STAGES = [
  { tag: "Agencia 360 · Miami", title: "Diseño que", gold: "se mueve.", body: "Marca, web, contenido y automatización que se ven increíbles y traen clientes.", credit: "" },
  { tag: "Marca y campañas", title: "Marcas que", gold: "se sienten.", body: "Identidad, dirección de arte y campañas completas.", credit: "Microbeau" },
  { tag: "Pauta y clientes", title: "Anuncios que", gold: "detienen.", body: "Piezas pensadas para parar el dedo y llevar a WhatsApp.", credit: "Resource Living" },
  { tag: "Producto", title: "Producto que", gold: "se antoja.", body: "Lanzamientos, empaque, redes y email con una sola línea visual.", credit: "Evenflo" },
  { tag: "Automatización", title: "Tu negocio", gold: "agenda solo.", body: "Página web animada + Google + WhatsApp que contesta y agenda clientes por ti, en español e inglés, a toda hora.", credit: "" },
];

const VS = `
attribute vec2 aA; attribute vec2 aB; attribute vec3 cA; attribute vec3 cB;
attribute float kA; attribute float kB; attribute vec4 rnd;
uniform float t, time, intro, size, fade; uniform vec2 res, center, box, mouse, tilt;
varying vec3 vC; varying float vA;
void main(){
  float d = clamp((t - rnd.x*0.35)/0.65, 0.0, 1.0); d = d*d*(3.0-2.0*d);
  vec2 p = mix(aA, aB, d);
  float k = mix(kA, kB, d);
  float burst = sin(d*3.14159);
  float z = (rnd.z-0.5)*burst*1.1 + (1.0-k)*(rnd.z-0.5)*0.8;
  p += vec2(cos(rnd.y*6.283+time*0.6), sin(rnd.y*6.283+time*0.8)) * (burst*0.28*rnd.w + 0.0025 + (1.0-k)*0.02);
  float i = clamp(intro*1.6 - rnd.w*0.6, 0.0, 1.0); i = 1.0-pow(1.0-i,3.0);
  p = mix((rnd.xy-0.5)*3.0, p, i);
  // giro 3D según el puntero
  float x = p.x*cos(tilt.x) + z*sin(tilt.x); z = z*cos(tilt.x) - p.x*sin(tilt.x);
  float y = p.y*cos(tilt.y) + z*sin(tilt.y); z = z*cos(tilt.y) - p.y*sin(tilt.y);
  float persp = 1.0/(1.0 - z*0.55);
  vec2 px = center + vec2(x, y)*box.y*persp;
  vec2 away = px - mouse; float dist = length(away);
  float push = smoothstep(110.0, 0.0, dist);
  px += normalize(away + 0.001) * push * 60.0;
  gl_Position = vec4(px.x/res.x*2.0-1.0, 1.0-px.y/res.y*2.0, 0.0, 1.0);
  gl_PointSize = size*persp*mix(0.7,1.0,k)*(1.0+push*0.8);
  vC = mix(cA, cB, d) + push*0.25;
  vA = mix(0.35, 1.0, k) * max(fade, push);
}`;

const FS = `
precision mediump float; varying vec3 vC; varying float vA;
void main(){
  float r = length(gl_PointCoord-0.5);
  if (r > 0.5) discard;
  gl_FragColor = vec4(vC, vA*smoothstep(0.5, 0.3, r));
}`;

const QVS = `
attribute vec2 q; uniform vec2 res, center, box; varying vec2 uv;
void main(){
  vec2 px = center + q*vec2(box.x, box.y);
  uv = q + 0.5;
  gl_Position = vec4(px.x/res.x*2.0-1.0, 1.0-px.y/res.y*2.0, 0.0, 1.0);
}`;

const QFS = `
precision mediump float; uniform sampler2D tex; uniform float alpha; uniform vec2 sz; varying vec2 uv;
void main(){
  vec2 p = abs(uv-0.5)*sz; float r = 22.0;
  float d = length(max(p - sz*0.5 + r, 0.0)) - r;
  vec4 c = texture2D(tex, uv);
  gl_FragColor = vec4(c.rgb, c.a*alpha*smoothstep(1.0, -1.0, d));
}`;

const W = 800;
const H = 1000;

function cover(img: HTMLImageElement) {
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;
  const s = Math.max(W / img.width, H / img.height);
  g.drawImage(img, (W - img.width * s) / 2, (H - img.height * s) / 2, img.width * s, img.height * s);
  return c;
}

function phone(tr: (s: string) => string) {
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;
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
    const small = window.innerWidth < 900;
    const COLS = small ? 110 : 170;
    const ROWS = Math.round(COLS * 1.25);
    const N = COLS * ROWS;

    const program = (v: string, f: string) => {
      const p = gl.createProgram()!;
      for (const [type, src] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]] as const) {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        gl.attachShader(p, s);
      }
      gl.linkProgram(p);
      return p;
    };
    const dots = program(VS, FS);
    const quad = program(QVS, QFS);
    if (!gl.getProgramParameter(dots, gl.LINK_STATUS) || !gl.getProgramParameter(quad, gl.LINK_STATUS)) {
      setLive(false);
      return;
    }

    const buffer = (data: Float32Array) => {
      const b = gl.createBuffer()!;
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      return b;
    };
    const rnd = new Float32Array(N * 4).map(() => Math.random());
    const rndBuf = buffer(rnd);
    const quadBuf = buffer(new Float32Array([-0.5, -0.5, 0.5, -0.5, -0.5, 0.5, 0.5, 0.5]));

    type Stage = { pos: WebGLBuffer; col: WebGLBuffer; k: WebGLBuffer; tex: WebGLTexture | null };
    const stages: (Stage | undefined)[] = [];

    const texture = (src: HTMLCanvasElement) => {
      const t = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return t;
    };

    // Rellena una etapa a partir de un lienzo 4:5 (una partícula por celda).
    const fromCanvas = (src: HTMLCanvasElement) => {
      const s = document.createElement("canvas");
      s.width = COLS;
      s.height = ROWS;
      const g = s.getContext("2d", { willReadFrequently: true })!;
      g.drawImage(src, 0, 0, COLS, ROWS);
      const d = g.getImageData(0, 0, COLS, ROWS).data;
      const pos = new Float32Array(N * 2);
      const col = new Float32Array(N * 3);
      const k = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        const on = d[i * 4 + 3] > 100;
        const x = ((i % COLS) + 0.5) / COLS - 0.5;
        const y = (Math.floor(i / COLS) + 0.5) / ROWS - 0.5;
        pos[i * 2] = on ? x * 0.8 : (rnd[i * 4 + 1] - 0.5) * 1.6;
        pos[i * 2 + 1] = on ? y : (rnd[i * 4 + 2] - 0.5) * 1.5;
        col.set(on ? [d[i * 4] / 255, d[i * 4 + 1] / 255, d[i * 4 + 2] / 255] : [0.69, 0.55, 0.34], i * 3);
        k[i] = on ? 1 : 0;
      }
      return { pos: buffer(pos), col: buffer(col), k: buffer(k), tex: texture(src) };
    };

    // El logo: partículas repartidas sobre la marca, con polvo dorado alrededor.
    const fromMark = (img: HTMLImageElement) => {
      const s = document.createElement("canvas");
      s.width = 400;
      s.height = Math.round((400 * img.height) / img.width);
      const g = s.getContext("2d", { willReadFrequently: true })!;
      g.drawImage(img, 0, 0, s.width, s.height);
      const d = g.getImageData(0, 0, s.width, s.height).data;
      const solid: number[] = [];
      for (let i = 0; i < s.width * s.height; i++) if (d[i * 4 + 3] > 128) solid.push(i);
      const pos = new Float32Array(N * 2);
      const col = new Float32Array(N * 3);
      const k = new Float32Array(N);
      const scale = 0.72 / s.width;
      for (let i = 0; i < N; i++) {
        const on = rnd[i * 4 + 3] > 0.22;
        if (on) {
          const p = solid[Math.floor(Math.random() * solid.length)];
          pos[i * 2] = ((p % s.width) + Math.random() - s.width / 2) * scale;
          pos[i * 2 + 1] = (Math.floor(p / s.width) + Math.random() - s.height / 2) * scale;
          const m = Math.min(1, Math.max(0, pos[i * 2] + pos[i * 2 + 1] + 0.5));
          col.set([0.99 - 0.28 * m, 0.93 - 0.38 * m, 0.78 - 0.44 * m], i * 3);
        } else {
          pos[i * 2] = (Math.random() - 0.5) * 1.7;
          pos[i * 2 + 1] = (Math.random() - 0.5) * 1.5;
          col.set([0.69, 0.55, 0.34], i * 3);
        }
        k[i] = on ? 1 : 0;
      }
      return { pos: buffer(pos), col: buffer(col), k: buffer(k), tex: null };
    };

    const load = (src: string) =>
      new Promise<HTMLImageElement>((ok, no) => {
        const im = new window.Image();
        im.onload = () => ok(im);
        im.onerror = no;
        im.src = src;
      });

    let started = 0;
    load("/brand/rge/rge-mark-white.png").then((im) => {
      if (dead) return;
      stages[0] = fromMark(im);
      started = performance.now();
    }).catch(() => setLive(false));
    ART.forEach((src, i) =>
      load(src).then((im) => {
        if (!dead) stages[i + 1] = fromCanvas(cover(im));
      }).catch(() => {})
    );
    redraw.current = () => {
      stages[4] = fromCanvas(phone(trRef.current));
    };
    redraw.current();

    let vw = 0;
    let vh = 0;
    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      vw = cv.clientWidth;
      vh = cv.clientHeight;
      cv.width = vw * dpr;
      cv.height = vh * dpr;
      gl.viewport(0, 0, cv.width, cv.height);
    };
    resize();
    window.addEventListener("resize", resize);

    const mouse = { x: -999, y: -999 };
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
    const move = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      tilt.tx = (mouse.x / vw - 0.5) * 0.5;
      tilt.ty = (mouse.y / vh - 0.5) * -0.3;
    };
    const leave = () => {
      mouse.x = mouse.y = -999;
      tilt.tx = tilt.ty = 0;
    };
    sec.addEventListener("pointermove", move);
    sec.addEventListener("pointerdown", move);
    sec.addEventListener("pointerleave", leave);
    sec.addEventListener("pointercancel", leave);
    sec.addEventListener("pointerup", (e) => e.pointerType === "touch" && leave());

    const U = (p: WebGLProgram, n: string) => gl.getUniformLocation(p, n);
    const attr = (p: WebGLProgram, n: string, b: WebGLBuffer, size: number) => {
      const l = gl.getAttribLocation(p, n);
      gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.enableVertexAttribArray(l);
      gl.vertexAttribPointer(l, size, gl.FLOAT, false, 0, 0);
    };
    const clearAttrs = () => {
      for (let i = 0; i < 8; i++) gl.disableVertexAttribArray(i);
    };
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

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

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      const A = stages[seg];
      const B = stages[seg + 1] ?? A;
      if (!A || !B) return;

      const wide = vw >= 900;
      let h = wide ? Math.min(vh * 0.74, vw * 0.5) : Math.min(vh * 0.5, vw * 1.05);
      if (!wide) {
        // en celular la pieza ocupa solo el espacio libre sobre el texto
        const room = (i: number) => (copy.current[i]?.offsetTop ?? vh * 0.6) - 96;
        h = Math.min(h, room(seg) + (room(seg + 1) - room(seg)) * t);
      }
      h = Math.max(160, h);
      const cx = wide ? Math.min(vw * 0.72, vw / 2 + 430) : vw / 2;
      const cy = wide ? vh * 0.54 : 84 + h / 2;
      tilt.x += (tilt.tx - tilt.x) * 0.06;
      tilt.y += (tilt.ty - tilt.y) * 0.06;

      // cuando la pieza queda quieta, aparece nítida sobre sus partículas
      const still = Math.max(0, 1 - Math.abs(smooth - near) / 0.14);
      const tex = stages[near]?.tex;
      const solid = tex ? still * still : 0;

      clearAttrs();
      gl.useProgram(dots);
      attr(dots, "aA", A.pos, 2);
      attr(dots, "aB", B.pos, 2);
      attr(dots, "cA", A.col, 3);
      attr(dots, "cB", B.col, 3);
      attr(dots, "kA", A.k, 1);
      attr(dots, "kB", B.k, 1);
      attr(dots, "rnd", rndBuf, 4);
      const set1 = (n: string, v: number) => gl.uniform1f(U(dots, n), v);
      set1("t", t);
      set1("time", now / 1000);
      set1("intro", Math.min(1, (now - started) / 2200));
      set1("size", ((h * 0.8) / COLS) * dpr * 1.55);
      set1("fade", 1 - solid);
      gl.uniform2f(U(dots, "res"), vw, vh);
      gl.uniform2f(U(dots, "center"), cx, cy);
      gl.uniform2f(U(dots, "box"), h * 0.8, h);
      gl.uniform2f(U(dots, "mouse"), mouse.x, mouse.y);
      gl.uniform2f(U(dots, "tilt"), tilt.x, tilt.y);
      gl.drawArrays(gl.POINTS, 0, N);

      if (solid > 0.01 && tex) {
        clearAttrs();
        gl.useProgram(quad);
        attr(quad, "q", quadBuf, 2);
        gl.uniform2f(U(quad, "res"), vw, vh);
        gl.uniform2f(U(quad, "center"), cx + tilt.x * 24, cy - tilt.y * 24);
        gl.uniform2f(U(quad, "box"), h * 0.8, h);
        gl.uniform2f(U(quad, "sz"), h * 0.8, h);
        gl.uniform1f(U(quad, "alpha"), solid);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      dead = true;
      redraw.current = null;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      sec.removeEventListener("pointermove", move);
      sec.removeEventListener("pointerdown", move);
      sec.removeEventListener("pointerleave", leave);
      sec.removeEventListener("pointercancel", leave);
    };
  }, []);

  return (
    <section ref={root} className="relative bg-ink" style={{ height: live ? "500vh" : "auto" }}>
      <div className={live ? "sticky top-0 h-svh overflow-hidden" : "relative overflow-hidden pt-28"}>
        <div aria-hidden className="pointer-events-none absolute -right-40 top-0 h-[700px] w-[700px] rounded-full bg-gold/15 blur-[160px]" />
        <canvas ref={canvas} aria-hidden className={live ? "absolute inset-0 h-full w-full" : "hidden"} />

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
                    ? "absolute inset-x-6 bottom-10 sm:inset-x-10 lg:bottom-auto lg:right-auto lg:top-1/2 lg:-mt-[210px] lg:max-w-[46%]"
                    : "pointer-events-auto max-w-2xl py-10"
                }
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.34em] text-gold sm:text-xs">{tr(s.tag)}</p>
                <Title className="mt-3 text-[clamp(2.6rem,6.6vw,6.6rem)] font-black leading-[0.95] tracking-tight text-paper lg:mt-5">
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
                  <Image src={decodeURIComponent(ART[i - 1].split("url=")[1].split("&")[0])} alt={s.credit} width={600} height={750} className="mt-6 h-auto w-full max-w-sm rounded-3xl" />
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
