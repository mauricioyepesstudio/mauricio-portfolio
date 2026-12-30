"use client";

import { useTr } from "@/components/i18n/Lang";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * Hero vivo a pantalla completa: miles de partículas arman muros con trabajo
 * real detrás de los textos, reaccionan al puntero y terminan en una onda
 * dorada con el WhatsApp que agenda. WebGL propio, sin librerías. Sin WebGL o
 * con movimiento reducido queda una versión estática con la misma información.
 */

const WA = "https://wa.me/17866041733?text=MARCA";

const opt = (src: string) => `/_next/image?url=${encodeURIComponent(src)}&w=640&q=80`;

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

const VS = `
attribute vec2 aA; attribute vec2 aB; attribute vec3 cA; attribute vec3 cB;
attribute float kA; attribute float kB; attribute vec4 rnd;
uniform float t, time, intro, size, fade, asp, lift; uniform vec2 res, center, box, mouse, tilt;
varying vec3 vC; varying float vA;
// onda de seda: u recorre el ancho, v el grosor
vec2 ribbon(vec2 u){
  float v = u.y - 0.5;
  float wave = 0.13*sin(u.x*5.0+time*0.45) + 0.06*sin(u.x*11.0-time*0.3);
  float thick = 0.03 + 0.34*abs(sin(u.x*4.0+time*0.25));
  return vec2((u.x-0.5)*asp*1.15, lift + wave + v*thick + 0.02*sin(u.x*23.0+v*9.0+time));
}
void main(){
  // el cambio de muro barre la pantalla de izquierda a derecha, como una ola dorada
  float lead = clamp(aA.x/asp + 0.5 + 0.07*sin(aA.y*9.0), 0.0, 1.0);
  float d = clamp((t - lead*0.55 - rnd.x*0.06)/0.39, 0.0, 1.0); d = d*d*(3.0-2.0*d);
  vec2 p = mix(mix(ribbon(aA), aA, step(0.5, kA)), mix(ribbon(aB), aB, step(0.5, kB)), d);
  float k = mix(kA, kB, d);
  float burst = sin(d*3.14159);
  float z = (rnd.z-0.5)*burst*0.3 + (1.0-k)*(rnd.z-0.5)*0.15;
  p += vec2(cos(rnd.y*6.283+time*0.6), sin(rnd.y*6.283+time*0.8)) * (burst*0.035*rnd.w + 0.0015);
  float i = clamp(intro*1.6 - rnd.w*0.6, 0.0, 1.0); i = 1.0-pow(1.0-i,3.0);
  p = mix(ribbon(rnd.xy), p, i);
  // giro 3D según el puntero
  float x = p.x*cos(tilt.x) + z*sin(tilt.x); z = z*cos(tilt.x) - p.x*sin(tilt.x);
  float y = p.y*cos(tilt.y) + z*sin(tilt.y); z = z*cos(tilt.y) - p.y*sin(tilt.y);
  float persp = 1.0/(1.0 - z*0.55);
  float gold = burst*0.85;
  vec2 px = center + vec2(x, y)*box.y*persp;
  vec2 away = px - mouse; float dist = length(away);
  float push = smoothstep(90.0, 0.0, dist);
  px += normalize(away + 0.001) * push * 9.0;
  gl_Position = vec4(px.x/res.x*2.0-1.0, 1.0-px.y/res.y*2.0, 0.0, 1.0);
  gl_PointSize = size*persp*mix(0.55,1.0,k)*(1.0+push*0.6);
  vC = mix(mix(cA, cB, d), vec3(0.83, 0.68, 0.43)*(0.75 + 0.45*rnd.w), gold) + push*0.25;
  vA = mix(0.7, max(fade, push), k);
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

// Muro de piezas en columnas, algo inclinado, del tamaño de la pantalla.
function wall(imgs: HTMLImageElement[], w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  g.fillStyle = "#0a0a0a";
  g.fillRect(0, 0, w, h);
  g.translate(w / 2, h / 2);
  g.rotate(-0.1);
  g.translate(-w / 2, -h / 2);
  const cols = w > h ? 5 : 3;
  const cw = (w * 1.2) / cols;
  const gap = cw * 0.045;
  let n = 0;
  for (let col = 0; col < cols; col++) {
    let y = -h * 0.2 - (col % 2 ? cw * 0.55 : cw * 0.1);
    while (y < h * 1.2) {
      const im = imgs[n++ % imgs.length];
      const th = Math.min(cw * 1.45, Math.max(cw * 0.6, (cw * im.height) / im.width));
      const x = -w * 0.1 + col * cw;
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
    let COLS = 1;
    let ROWS = 1;
    let N = 1;
    const measure = () => {
      const count = vw < 900 ? 17000 : 44000;
      COLS = Math.round(Math.sqrt((count * vw) / vh));
      ROWS = Math.round(count / COLS);
      N = COLS * ROWS;
    };
    measure();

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
    let rnd = new Float32Array(0);
    let rndBuf: WebGLBuffer;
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

    // Cada celda de la pantalla es una partícula; lo transparente va a la onda.
    const fromCanvas = (src: HTMLCanvasElement): Stage => {
      const s = document.createElement("canvas");
      s.width = COLS;
      s.height = ROWS;
      const g = s.getContext("2d", { willReadFrequently: true })!;
      g.drawImage(src, 0, 0, COLS, ROWS);
      const d = g.getImageData(0, 0, COLS, ROWS).data;
      const pos = new Float32Array(N * 2);
      const col = new Float32Array(N * 3);
      const k = new Float32Array(N);
      const asp = vw / vh;
      for (let i = 0; i < N; i++) {
        const on = d[i * 4 + 3] > 100;
        pos[i * 2] = on ? (((i % COLS) + 0.5) / COLS - 0.5) * asp * 1.06 : rnd[i * 4 + 1];
        pos[i * 2 + 1] = on ? ((Math.floor(i / COLS) + 0.5) / ROWS - 0.5) * 1.06 : rnd[i * 4 + 2];
        const m = rnd[i * 4 + 3];
        col.set(on ? [d[i * 4] / 255, d[i * 4 + 1] / 255, d[i * 4 + 2] / 255] : [0.62 + 0.37 * m, 0.48 + 0.42 * m, 0.27 + 0.45 * m], i * 3);
        k[i] = on ? 1 : 0;
      }
      return { pos: buffer(pos), col: buffer(col), k: buffer(k), tex: texture(src) };
    };

    const load = (src: string) =>
      new Promise<HTMLImageElement>((ok, no) => {
        const im = new window.Image();
        im.onload = () => ok(im);
        im.onerror = no;
        im.src = src;
      });

    let started = 0;
    const loaded = new Map<string, HTMLImageElement>();
    const size = () => {
      const w = Math.round(Math.min(1600, vw * Math.min(window.devicePixelRatio || 1, 2)));
      return [w, Math.round((w * vh) / vw)];
    };
    const drop = (st?: Stage) => {
      if (!st) return;
      [st.pos, st.col, st.k].forEach((b) => gl.deleteBuffer(b));
      gl.deleteTexture(st.tex);
    };
    const buildWall = (i: number) => {
      const imgs = WALLS[i].map((s) => loaded.get(s)).filter((x): x is HTMLImageElement => !!x);
      if (imgs.length < WALLS[i].length) return;
      const [w, h] = size();
      drop(stages[i]);
      stages[i] = fromCanvas(wall(imgs, w, h));
      if (i === 0 && !started) started = performance.now();
    };
    const buildPhone = () => {
      const [w, h] = size();
      const wide = vw >= 900;
      const room = (copy.current[4]?.offsetTop ?? vh * 0.55) - 100;
      const ph = wide ? Math.min(vh * 0.74, vw * 0.55) : Math.max(180, Math.min(vh * 0.5, room));
      const x = wide ? Math.min(vw * 0.72, vw / 2 + 430) : vw / 2;
      const y = wide ? vh * 0.55 : 88 + ph / 2;
      const k = w / vw;
      drop(stages[4]);
      stages[4] = fromCanvas(phone(trRef.current, w, h, x * k, y * k, ph * k));
    };
    const buildAll = () => {
      measure();
      rnd = new Float32Array(N * 4).map(() => Math.random());
      gl.deleteBuffer(rndBuf);
      rndBuf = buffer(rnd);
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
      const cx = vw / 2;
      const cy = vh / 2;
      tilt.x += (tilt.tx - tilt.x) * 0.06;
      tilt.y += (tilt.ty - tilt.y) * 0.06;

      // cuando la pieza queda quieta, aparece nítida sobre sus partículas
      // en la etapa del teléfono el fondo ya es negro: el velo se retira
      if (veil.current) veil.current.style.opacity = String(wide ? 1 : Math.min(1, Math.max(0, 4 - smooth)));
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
      set1("intro", Math.min(1, (now - started) / 2600));
      set1("asp", vw / vh);
      set1("lift", wide ? 0.08 : -0.2);
      set1("size", ((vw * 1.06) / COLS) * dpr * 1.5);
      set1("fade", 1 - solid);
      gl.uniform2f(U(dots, "res"), vw, vh);
      gl.uniform2f(U(dots, "center"), cx, cy);
      gl.uniform2f(U(dots, "box"), vh, vh);
      gl.uniform2f(U(dots, "mouse"), mouse.x, mouse.y);
      gl.uniform2f(U(dots, "tilt"), tilt.x * 0.25, tilt.y * 0.25);
      gl.drawArrays(gl.POINTS, 0, N);

      if (solid > 0.01 && tex) {
        clearAttrs();
        gl.useProgram(quad);
        attr(quad, "q", quadBuf, 2);
        gl.uniform2f(U(quad, "res"), vw, vh);
        gl.uniform2f(U(quad, "center"), cx + tilt.x * 24, cy - tilt.y * 24);
        gl.uniform2f(U(quad, "box"), vw * 1.06, vh * 1.06);
        gl.uniform2f(U(quad, "sz"), vw * 1.06, vh * 1.06);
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
      window.clearTimeout(timer);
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
        <canvas ref={canvas} aria-hidden className={live ? "absolute inset-0 h-full w-full" : "hidden"} />
        {live && <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/90 to-transparent" />}
        {live && (
          <div ref={veil} aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(10,10,10,.97)_0%,rgba(10,10,10,.9)_40%,rgba(10,10,10,.2)_68%,rgba(10,10,10,.4)_100%)] lg:bg-[linear-gradient(to_right,rgba(10,10,10,.96)_0%,rgba(10,10,10,.88)_34%,rgba(10,10,10,.35)_62%,rgba(10,10,10,.08)_100%)]" />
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
