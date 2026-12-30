"use client";

import { useEffect, useRef, useState } from "react";
import { useTr } from "@/components/i18n/Lang";

/**
 * Portal de luz a pantalla completa: un halo y una cinta de seda dorada que se
 * mueven solos y siguen el puntero. Un solo shader, sin librerías ni imágenes.
 * Sin WebGL queda un degradado; con movimiento reducido, un cuadro quieto.
 */

const WA = "https://wa.me/17866041733?text=MARCA";

const VS = "attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }";

const FS = `
precision highp float;
uniform vec2 res, mouse; uniform float t;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
// cinta translúcida: brilla en los pliegues y en los bordes
float silk(vec2 p, float ph, float amp, float y0, float wmax){
  float x = p.x;
  float c = y0 + amp*sin(x*2.3 + t*0.42 + ph) + amp*0.45*sin(x*4.9 - t*0.27 + ph*2.0);
  float w = 0.006 + wmax*pow(abs(sin(x*1.9 + t*0.23 + ph*1.3)), 1.4);
  float d = (p.y - c)/w;
  float inside = smoothstep(1.06, 0.9, abs(d));
  float body = inside*(0.10 + 0.55*pow(abs(d), 3.0));
  float threads = inside*0.09*pow(0.5 + 0.5*sin(d*34.0 + x*7.0 + t), 6.0);
  float edge = exp(-abs(abs(d) - 1.0)*w*260.0)*0.55;
  float glow = exp(-max(abs(p.y - c) - w, 0.0)*16.0)*0.10;
  return body + threads + edge + glow + exp(-abs(p.y - c)*90.0)*0.35*smoothstep(0.09, 0.0, w);
}
void main(){
  vec2 uv = gl_FragCoord.xy/res;
  float asp = res.x/res.y;
  float tall = step(asp, 0.9);
  vec2 p = vec2((uv.x - 0.5)*asp, uv.y - 0.5);
  vec2 m = (mouse - 0.5)*vec2(asp, 1.0);
  float horizon = mix(0.16, 0.19, tall);
  vec2 q = p; q.x *= mix(1.0, 1.9, tall);
  q.y += 0.07*exp(-dot(p - m, p - m)*7.0)*sin(t*1.6 + p.x*6.0);
  // halo del portal
  vec2 h = p - vec2(0.0, horizon);
  float R = min(0.29, asp*0.43);
  float r = length(h), a = atan(h.y, h.x);
  float sweep = 0.35 + 0.65*pow(0.5 + 0.5*cos(a - t*0.5), 3.0);
  float ring = exp(-abs(r - R)*190.0)*sweep*0.95 + exp(-abs(r - R)*17.0)*sweep*0.24;
  ring += exp(-abs(r - R*1.17)*260.0)*(0.5 + 0.5*cos(a + t*0.33))*0.22;
  float light = silk(q, 0.0, 0.085, horizon, 0.11) + 0.75*silk(q, 2.4, 0.11, horizon - 0.02, 0.075)
              + 0.45*silk(q, 4.3, 0.06, horizon + 0.03, 0.05);
  float core = exp(-r*r/(R*R)*2.6)*0.10;
  float v = light + ring + core;
  // polvo de luz
  vec2 cell = floor(gl_FragCoord.xy/3.0);
  float n = hash(cell);
  float dust = step(0.9965, n)*(0.5 + 0.5*sin(t*2.0 + n*900.0))*(0.25 + v);
  vec3 gold = vec3(0.80, 0.62, 0.34), pale = vec3(1.0, 0.95, 0.83);
  vec3 col = vec3(0.039) + gold*v + (pale - gold)*pow(clamp(v - 0.25, 0.0, 1.0), 1.5) + pale*dust;
  col += (hash(gl_FragCoord.xy + fract(t)) - 0.5)*0.035;
  // el texto va abajo sobre negro
  col = mix(vec3(0.039), col, smoothstep(0.0, mix(0.46, 0.52, tall), uv.y)*0.92 + 0.08);
  gl_FragColor = vec4(col, 1.0);
}`;

function usePortal(ref: React.RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const cv = ref.current;
    const gl = cv?.getContext("webgl", { antialias: false, powerPreference: "high-performance" });
    if (!cv || !gl) return;
    const prog = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]] as const) {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      gl.attachShader(prog, sh);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(prog, "res");
    const uT = gl.getUniformLocation(prog, "t");
    const uMouse = gl.getUniformLocation(prog, "mouse");

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const goal = { x: 0.5, y: 0.66 };
    const at = { ...goal };
    let raf = 0;
    let visible = true;
    const draw = (now: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.round(cv.clientWidth * dpr);
      const h = Math.round(cv.clientHeight * dpr);
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
        gl.viewport(0, 0, w, h);
      }
      at.x += (goal.x - at.x) * 0.05;
      at.y += (goal.y - at.y) * 0.05;
      gl.uniform2f(uRes, w, h);
      gl.uniform1f(uT, still ? 4 : now / 1000);
      gl.uniform2f(uMouse, at.x, at.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (visible && !still) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      visible = e.isIntersecting;
      if (visible) raf = requestAnimationFrame(draw);
    });
    seen.observe(cv);
    const move = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      goal.x = (e.clientX - r.left) / r.width;
      goal.y = 1 - (e.clientY - r.top) / r.height;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      seen.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, [ref]);
}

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
  const canvas = useRef<HTMLCanvasElement>(null);
  usePortal(canvas);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setLine((n) => (n + 1) % LINES.length), 3600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="relative h-svh min-h-[620px] overflow-hidden bg-ink">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_42%_at_50%_32%,rgba(176,141,87,.35),transparent_70%)]" />
      <canvas ref={canvas} aria-hidden className="absolute inset-0 h-full w-full" />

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
