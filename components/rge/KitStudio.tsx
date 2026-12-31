"use client";

import { Cormorant_Garamond } from "next/font/google";
import { useCallback, useEffect, useRef, useState } from "react";
import { T, useTr } from "@/components/i18n/Lang";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["600", "700"] });

const GOLD = "#c9a45c";
const GOLD_LIGHT = "#ecd9a6";
const INK = "#0a0a0a";
const PAPER = "#f4f2ee";
const W = 1080;
// SHA-256 del código de acceso que quita la marca de agua. El código no vive en el repo.
const ACCESS_HASH = "6bcde6e19da79908b1855b8e25002bd1629af42f81e8adf5068a3b55420e836a";
const STORE = "rge_studio";
const WHATSAPP = "https://wa.me/17866041733?text=Quiero%20las%20plantillas%20negro%20y%20oro%20sin%20marca%20de%20agua";

type Layout = "portada" | "arco" | "marco";
type Fields = { kicker: string; title: string; sub: string; price: string; contact: string };
type Niche = { id: string; name: string; copy: Record<Layout, Fields> };

const f = (kicker: string, title: string, sub: string, price: string, contact: string): Fields => ({ kicker, title, sub, price, contact });
const tel = "(000) 000-0000";

const NICHES: Niche[] = [
  {
    id: "restaurante",
    name: "Restaurantes",
    copy: {
      portada: f("Plato de la casa", "Sabor que se recuerda", "Reserva tu mesa esta noche", "$24", `@turestaurante · ${tel}`),
      arco: f("Cena especial", "Una noche para dos", "Entrada, plato fuerte y postre", "$59", `@turestaurante · ${tel}`),
      marco: f("Solo este viernes", "Menú de autor", "Cupos limitados", "$35", `@turestaurante · ${tel}`),
    },
  },
  {
    id: "salon",
    name: "Salones y spas",
    copy: {
      portada: f("Nuevo servicio", "Tu mejor versión", "Color, corte y peinado", "$95", `@tusalon · ${tel}`),
      arco: f("Temporada", "Balayage de lujo", "Tonos miel y caramelo", "$160", `@tusalon · ${tel}`),
      marco: f("Citas libres", "Brilla este fin de semana", "Agenda hoy tu hora", "$45", `@tusalon · ${tel}`),
    },
  },
  {
    id: "casa",
    name: "Realtors",
    copy: {
      portada: f("Nueva en el mercado", "Vive frente al agua", "4 hab · 3 baños · 2,800 pies²", "$895K", `@tuagente · ${tel}`),
      arco: f("Open house", "Ven a conocerla", "Domingo de 1 a 4 PM", "1–4", `@tuagente · ${tel}`),
      marco: f("Vendida", "Otra familia feliz", "¿La tuya es la próxima?", "SOLD", `@tuagente · ${tel}`),
    },
  },
  {
    id: "academia",
    name: "Academias",
    copy: {
      portada: f("Matrícula abierta", "Aprende a tocar como sueñas", "Piano, guitarra y canto", "$89", `@tuacademia · ${tel}`),
      arco: f("Clases privadas", "Tu primera canción", "45 minutos, a tu ritmo", "$35", `@tuacademia · ${tel}`),
      marco: f("Nuevo grupo", "Inglés con confianza", "Lunes y miércoles 7 PM", "$99", `@tuacademia · ${tel}`),
    },
  },
  {
    id: "agenda",
    name: "Limpieza y detailing",
    copy: {
      portada: f("Detailing premium", "Como recién salido", "Vamos hasta tu casa", "$149", `@tuempresa · ${tel}`),
      arco: f("Plan mensual", "Siempre impecable", "Dos lavados completos al mes", "$79", `@tuempresa · ${tel}`),
      marco: f("Horarios libres", "Reserva tu brillo", "Esta semana, cupos abiertos", "$60", `@tuempresa · ${tel}`),
    },
  },
];

const LAYOUTS: Layout[] = ["portada", "arco", "marco"];
export const DESIGNS = NICHES.flatMap((n) => LAYOUTS.map((layout) => ({ key: `${n.id}-${layout}`, niche: n, layout })));

function cover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, w: number, h: number) {
  const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const sw = w / s;
  const sh = h / s;
  ctx.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) * 0.4, sw, sh, x, y, w, h);
}

/** Escribe texto centrado, partido en líneas, reduciendo la letra hasta que quepa. Devuelve el alto usado. */
function block(ctx: CanvasRenderingContext2D, text: string, cx: number, top: number, maxW: number, size: number, font: (s: number) => string, color: string, maxLines = 2) {
  let lines: string[] = [];
  let s = size;
  for (; s > 26; s -= 4) {
    ctx.font = font(s);
    lines = [];
    for (const word of text.split(/\s+/)) {
      const last = lines[lines.length - 1];
      if (last !== undefined && ctx.measureText(`${last} ${word}`).width <= maxW) lines[lines.length - 1] = `${last} ${word}`;
      else lines.push(word);
    }
    if (lines.length <= maxLines && lines.every((l) => ctx.measureText(l).width <= maxW)) break;
  }
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  lines.forEach((l, i) => ctx.fillText(l, cx, top + i * s * 1.02, maxW));
  return lines.length * s * 1.02;
}

function goldGradient(ctx: CanvasRenderingContext2D, x: number, w: number) {
  const g = ctx.createLinearGradient(x, 0, x + w, 0);
  g.addColorStop(0, "#9a7a3f");
  g.addColorStop(0.5, GOLD_LIGHT);
  g.addColorStop(1, "#9a7a3f");
  return g;
}

function kickerText(ctx: CanvasRenderingContext2D, text: string, y: number, sans: string) {
  ctx.save();
  ctx.letterSpacing = "9px";
  ctx.font = `700 28px ${sans}`;
  ctx.fillStyle = GOLD;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillText(text.toUpperCase(), W / 2, y, W - 180);
  ctx.restore();
}

function pill(ctx: CanvasRenderingContext2D, text: string, y: number, sans: string) {
  ctx.font = `800 44px ${sans}`;
  const w = Math.min(ctx.measureText(text).width + 110, W - 200);
  ctx.fillStyle = goldGradient(ctx, (W - w) / 2, w);
  ctx.beginPath();
  ctx.roundRect((W - w) / 2, y, w, 90, 45);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, W / 2, y + 47, w - 40);
}

function draw(canvas: HTMLCanvasElement, layout: Layout, d: Fields, img: HTMLImageElement, H: number, sans: string, mark: boolean) {
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const title = (s: number) => `700 ${s}px ${serif.style.fontFamily}`;
  const body = (s: number) => `500 ${s}px ${sans}`;
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = GOLD;

  if (layout === "portada") {
    cover(ctx, img, 0, 0, W, H);
    const g = ctx.createLinearGradient(0, H * 0.35, 0, H);
    g.addColorStop(0, "rgba(10,10,10,0)");
    g.addColorStop(0.45, "rgba(10,10,10,0.88)");
    g.addColorStop(1, INK);
    ctx.fillStyle = g;
    ctx.fillRect(0, H * 0.35, W, H * 0.65);
    ctx.lineWidth = 3;
    ctx.strokeRect(36, 36, W - 72, H - 72);
    ctx.lineWidth = 1;
    ctx.strokeRect(50, 50, W - 100, H - 100);
    const top = H - 610;
    kickerText(ctx, d.kicker, top, sans);
    const h = block(ctx, d.title, W / 2, top + 60, W - 180, 112, title, PAPER);
    block(ctx, d.sub, W / 2, top + 80 + h, W - 200, 36, body, "#d8d3c8");
    pill(ctx, d.price, H - 245, sans);
    block(ctx, d.contact, W / 2, H - 118, W - 180, 30, body, GOLD_LIGHT, 1);
  } else if (layout === "arco") {
    const x = 170;
    const w = W - 340;
    const y = 150;
    const h = H - 750;
    const arch = (pad: number) => {
      const r = w / 2 + pad;
      ctx.beginPath();
      ctx.moveTo(W / 2 - r, y + h + pad);
      ctx.lineTo(W / 2 - r, y + w / 2);
      ctx.arc(W / 2, y + w / 2, r, Math.PI, 0);
      ctx.lineTo(W / 2 + r, y + h + pad);
      ctx.closePath();
    };
    kickerText(ctx, d.kicker, 68, sans);
    ctx.save();
    arch(0);
    ctx.clip();
    cover(ctx, img, x, y, w, h);
    ctx.restore();
    ctx.lineWidth = 3;
    arch(16);
    ctx.stroke();
    const t = y + h + 55;
    const th = block(ctx, d.title, W / 2, t, W - 160, 108, title, PAPER);
    block(ctx, d.sub, W / 2, t + th + 16, W - 200, 36, body, "#d8d3c8");
    pill(ctx, d.price, H - 215, sans);
    block(ctx, d.contact, W / 2, H - 90, W - 180, 30, body, GOLD_LIGHT, 1);
  } else {
    ctx.lineWidth = 2;
    ctx.strokeRect(34, 34, W - 68, H - 68);
    kickerText(ctx, d.kicker, 90, sans);
    block(ctx, d.title, W / 2, 150, W - 170, 112, title, goldGradient(ctx, 100, W - 200) as unknown as string);
    const y = 420;
    const h = H - y - 270;
    cover(ctx, img, 90, y, W - 180, h);
    ctx.lineWidth = 3;
    ctx.strokeRect(74, y - 16, W - 148, h + 32);
    ctx.fillStyle = goldGradient(ctx, W - 300, 220);
    ctx.beginPath();
    ctx.arc(W - 185, y + h - 30, 112, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.font = `800 58px ${sans}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(d.price, W - 185, y + h - 30, 190);
    block(ctx, d.sub, W / 2, H - 190, W - 200, 38, body, PAPER, 1);
    block(ctx, d.contact, W / 2, H - 112, W - 180, 30, body, GOLD_LIGHT, 1);
  }

  if (mark) {
    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.rotate(-Math.PI / 7);
    ctx.font = `800 54px ${sans}`;
    ctx.fillStyle = "rgba(255,255,255,0.22)";
    ctx.textAlign = "center";
    for (let y = -H; y < H; y += 290) ctx.fillText("REAL GROUP · VISTA PREVIA", 0, y);
    ctx.restore();
  }
}

const images = new Map<string, Promise<HTMLImageElement>>();
function load(src: string) {
  let p = images.get(src);
  if (!p) {
    p = new Promise((resolve, reject) => {
      const img = new window.Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
    images.set(src, p);
  }
  return p;
}

async function fonts() {
  const sans = getComputedStyle(document.body).fontFamily;
  await Promise.all([document.fonts.load(`700 80px ${serif.style.fontFamily}`), document.fonts.load(`800 40px ${sans}`)]).catch(() => {});
  return sans;
}

const photoOf = (id: string) => `/brand/rge/kits-studio/${id}.webp`;

export function Thumb({ design, onPick, active, label }: { design: (typeof DESIGNS)[number]; onPick: () => void; active: boolean; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let off = false;
    Promise.all([load(photoOf(design.niche.id)), fonts()]).then(([img, sans]) => {
      if (!off && ref.current) draw(ref.current, design.layout, design.niche.copy[design.layout], img, 1350, sans, false);
    });
    return () => {
      off = true;
    };
  }, [design]);
  return (
    <button type="button" onClick={onPick} aria-pressed={active} aria-label={label} className={`group overflow-hidden rounded-xl border transition hover:-translate-y-1 motion-reduce:transform-none ${active ? "border-gold ring-2 ring-gold" : "border-line"}`}>
      <canvas ref={ref} width={W} height={1350} className="block aspect-[4/5] h-auto w-full" />
    </button>
  );
}

export default function KitStudio() {
  const tr = useTr();
  const [niche, setNiche] = useState(NICHES[0].id);
  const [key, setKey] = useState(DESIGNS[0].key);
  const design = DESIGNS.find((d) => d.key === key) ?? DESIGNS[0];
  const [fields, setFields] = useState<Fields>(design.niche.copy[design.layout]);
  const [photo, setPhoto] = useState<string | null>(null);
  const [story, setStory] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [delivery, setDelivery] = useState<string | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const editor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const entrega = params.get("entrega");
    if (entrega && /^k0[1-5]-[a-f0-9]{12}$/.test(entrega)) setDelivery(`https://mauricio-kits.vercel.app/descarga/${entrega}.html`);
    let code = params.get("acceso");
    try {
      code = code ?? localStorage.getItem(STORE);
    } catch {}
    if (!code) return;
    const value = code;
    crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)).then((buf) => {
      const hex = Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
      if (hex !== ACCESS_HASH) return;
      setUnlocked(true);
      try {
        localStorage.setItem(STORE, value);
      } catch {}
    });
  }, []);

  const render = useCallback(async () => {
    const [img, sans] = await Promise.all([load(photo ?? photoOf(design.niche.id)), fonts()]);
    if (canvas.current) draw(canvas.current, design.layout, fields, img, story ? 1920 : 1350, sans, !unlocked);
  }, [design, fields, photo, story, unlocked]);

  useEffect(() => {
    render();
  }, [render]);

  const pick = (d: (typeof DESIGNS)[number]) => {
    setKey(d.key);
    setFields(d.niche.copy[d.layout]);
    editor.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const download = () => {
    canvas.current?.toBlob((blob) => {
      if (!blob) return;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `${design.key}-${story ? "historia" : "post"}.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }, "image/png");
  };

  const chip = (on: boolean) => `min-h-11 rounded-full border px-5 text-sm font-semibold ${on ? "border-gold bg-gold text-black" : "border-line text-paper"}`;
  const inputs: [keyof Fields, string][] = [
    ["kicker", "Antetítulo"],
    ["title", "Titular"],
    ["sub", "Detalle"],
    ["price", "Precio u oferta"],
    ["contact", "Usuario y teléfono"],
  ];

  return (
    <section className="mt-16 border-t border-gold/40 pt-12" aria-labelledby="estudio">
      <p className="eyebrow text-gold">
        <T k="Colección Negro y Oro" />
      </p>
      <h2 id="estudio" className={`scroll-mt-32 ${serif.className} mt-3 text-[clamp(2.25rem,6vw,4rem)] leading-none text-paper`}>
        <T k="Diseña tu pieza aquí mismo." />
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-7 text-bone">
        <T k="Plantillas propias de Real Group. Elige una, cambia el texto, sube tu foto y descárgala lista para publicar." />
      </p>
      {delivery && (
        <a href={delivery} className="mt-6 inline-flex min-h-11 items-center rounded-full bg-gold px-6 font-semibold text-black">
          <T k="Gracias por tu compra: descarga tu kit" />
        </a>
      )}

      <div className="mt-8 flex flex-wrap gap-2">
        {NICHES.map((n) => (
          <button key={n.id} type="button" onClick={() => setNiche(n.id)} aria-pressed={niche === n.id} className={chip(niche === n.id)}>
            {tr(n.name)}
          </button>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-6">
        {DESIGNS.filter((d) => d.niche.id === niche).map((d) => (
          <Thumb key={d.key} design={d} active={d.key === key} onPick={() => pick(d)} label={`${tr("Editar")}: ${d.niche.copy[d.layout].title}`} />
        ))}
      </div>

      <div ref={editor} className="mt-12 grid scroll-mt-28 items-start gap-8 rounded-3xl border border-gold/40 p-5 sm:p-8 md:grid-cols-2">
        <canvas ref={canvas} width={W} height={1350} role="img" aria-label={fields.title} className="mx-auto h-auto max-h-[75vh] w-auto max-w-full rounded-xl" />
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setStory(false)} aria-pressed={!story} className={chip(!story)}>
              <T k="Post 4:5" />
            </button>
            <button type="button" onClick={() => setStory(true)} aria-pressed={story} className={chip(story)}>
              <T k="Historia 9:16" />
            </button>
          </div>
          {inputs.map(([name, label]) => (
            <label key={name} className="block text-xs font-semibold uppercase tracking-widest text-bone">
              {tr(label)}
              <input
                value={fields[name]}
                maxLength={60}
                onChange={(e) => setFields({ ...fields, [name]: e.target.value })}
                className="mt-1 block min-h-11 w-full rounded-lg border border-line bg-transparent px-3 text-base font-normal normal-case tracking-normal text-paper"
              />
            </label>
          ))}
          <label className="block text-xs font-semibold uppercase tracking-widest text-bone">
            <T k="Tu foto (no se sube a ningún servidor)" />
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setPhoto(URL.createObjectURL(file));
              }}
              className="mt-2 block w-full text-sm font-normal normal-case tracking-normal text-bone file:mr-3 file:min-h-11 file:rounded-full file:border-0 file:bg-paper file:px-5 file:font-semibold file:text-black"
            />
          </label>
          <div className="flex flex-wrap gap-3 pt-2">
            <button type="button" onClick={download} className="min-h-11 rounded-full bg-gold px-7 font-semibold text-black hover:opacity-90">
              <T k={unlocked ? "Descargar imagen" : "Descargar vista previa"} />
            </button>
            {!unlocked && (
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full border border-gold px-7 font-semibold text-gold">
                <T k="Quiero sin marca de agua" />
              </a>
            )}
          </div>
          <p className="text-xs leading-5 text-bone">
            <T k="Las fotos de muestra son generadas con IA; cámbialas por las tuyas." />
          </p>
        </div>
      </div>
    </section>
  );
}
