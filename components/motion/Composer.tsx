"use client";

import { useEffect, useRef, useState } from "react";
import { useTr } from "@/components/i18n/Lang";

/** Compositor: el visitante escribe y la pieza se arma sola con código, en su navegador. */
const FORMATS = [{ id: "Publicación", w: 1080, h: 1350 }, { id: "Historia", w: 1080, h: 1920 }, { id: "Flyer", w: 1275, h: 1650 }];
const STYLES = [
  { id: "Oro", bg: ["#0a0a0a", "#3a2c14"], ink: "#f4f2ee", accent: "#d9b36c" },
  { id: "Claro", bg: ["#f4f2ee", "#e6dcc8"], ink: "#14110c", accent: "#9a7437" },
  { id: "Color", bg: ["#2b2fa3", "#6d3fa8"], ink: "#ffffff", accent: "#ffd166" },
];
const WA = "https://wa.me/17866041733?text=";

export default function Composer() {
  const tr = useTr();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [biz, setBiz] = useState("");
  const [msg, setMsg] = useState("");
  const [f, setF] = useState(0);
  const [st, setSt] = useState(0);
  const [photo, setPhoto] = useState<HTMLImageElement | null>(null);
  const [fallback, setFallback] = useState<HTMLImageElement | null>(null);
  const [demo, setDemo] = useState("");
  const [rev, setRev] = useState(0);

  // demostración: el texto se escribe solo hasta que el visitante toma el control
  useEffect(() => {
    const text = tr("Gran apertura este sábado");
    let i = 0;
    const id = window.setInterval(() => { i += 1; setDemo(text.slice(0, i)); if (i >= text.length) window.clearInterval(id); }, 70);
    return () => window.clearInterval(id);
  }, [tr]);
  useEffect(() => {
    const im = new window.Image();
    im.onload = () => setFallback(im);
    im.src = "/_next/image?url=%2Fprojects%2Fresource-living%2Fcampaigns%2F06-broward-palm-beach-oct-2026%2Fhero%2Fbiscayne-bay-living-room-hero.jpg&w=1920&q=85";
  }, []);
  useEffect(() => setRev((r) => r + 1), [f, st, photo]);

  const name = biz.trim() || tr("Su negocio");
  const line = msg.trim() || demo;

  useEffect(() => {
    const cv = canvas.current; if (!cv) return;
    const { w, h } = FORMATS[f]; const s = STYLES[st];
    cv.width = w; cv.height = h;
    const g = cv.getContext("2d")!;
    const grad = g.createLinearGradient(0, 0, w, h); grad.addColorStop(0, s.bg[0]); grad.addColorStop(1, s.bg[1]);
    g.fillStyle = grad; g.fillRect(0, 0, w, h);
    const img = photo ?? fallback;
    const ph = h * 0.56;
    if (img) {
      const k = Math.max(w / img.width, ph / img.height);
      g.save(); g.beginPath(); g.rect(0, 0, w, ph); g.clip();
      g.drawImage(img, (w - img.width * k) / 2, (ph - img.height * k) / 2, img.width * k, img.height * k);
      const fade = g.createLinearGradient(0, ph * 0.55, 0, ph); fade.addColorStop(0, "rgba(0,0,0,0)"); fade.addColorStop(1, s.bg[0]);
      g.fillStyle = fade; g.fillRect(0, 0, w, ph); g.restore();
    }
    const font = getComputedStyle(document.body).fontFamily;
    const pad = w * 0.075;
    g.fillStyle = s.accent; g.font = `800 ${w * 0.034}px ${font}`; g.textBaseline = "top";
    g.fillText(name.toUpperCase(), pad, ph + h * 0.015, w - pad * 2);
    // titular: ajusta el tamaño hasta que quepa
    let size = w * 0.13; let lines: string[] = [];
    do {
      g.font = `900 ${size}px ${font}`; lines = [""];
      for (const word of line.split(" ")) {
        const t = `${lines[lines.length - 1]} ${word}`.trim();
        if (g.measureText(t).width > w - pad * 2 && lines[lines.length - 1]) lines.push(word); else lines[lines.length - 1] = t;
      }
      size -= 6;
    } while (size > 40 && (lines.length * size * 1.05 > h * 0.25 || lines.some((l) => g.measureText(l).width > w - pad * 2)));
    g.fillStyle = s.ink;
    lines.forEach((l, i) => g.fillText(l, pad, ph + h * 0.06 + i * (size + 6) * 1.02));
    g.fillStyle = s.accent; g.fillRect(pad, h - h * 0.11, w * 0.34, h * 0.052);
    g.fillStyle = s.bg[0]; g.font = `800 ${w * 0.03}px ${font}`; g.textBaseline = "middle";
    g.fillText(tr("Escríbanos hoy"), pad + w * 0.03, h - h * 0.084);
    g.fillStyle = s.ink; g.globalAlpha = 0.55; g.textAlign = "right"; g.font = `700 ${w * 0.022}px ${font}`;
    g.fillText("Real Group · " + tr("boceto"), w - pad, h - h * 0.035);
    g.globalAlpha = 1; g.textAlign = "left";
  }, [name, line, f, st, photo, fallback, tr]);

  const upload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return;
    const url = URL.createObjectURL(file);
    const im = new window.Image();
    im.onload = () => { setPhoto(im); URL.revokeObjectURL(url); };
    im.src = url;
  };
  const download = () => canvas.current?.toBlob((b) => {
    if (!b) return;
    const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "boceto-real-group.png"; a.click();
  });
  const brief = `${tr("Quiero la versión final de esta pieza")}: ${tr(FORMATS[f].id)}, ${name}, "${line}"`;
  const chip = (on: boolean) => `min-h-11 rounded-full px-5 text-sm font-bold transition ${on ? "bg-gold text-black" : "border border-line text-bone hover:border-gold"}`;
  const field = "min-h-12 w-full rounded-2xl border border-line bg-black/40 px-4 text-paper placeholder:text-bone/60 focus:border-gold focus:outline-none";

  return (
    <section className="relative overflow-hidden bg-ink pb-20 pt-32">
      <style>{`@keyframes dev{from{filter:blur(26px) saturate(0);transform:scale(1.06) rotate(-1.5deg);opacity:.3}}.dev{animation:dev 1.1s cubic-bezier(.2,.8,.2,1) both}`}</style>
      <div aria-hidden className="pointer-events-none absolute right-0 top-0 h-[700px] w-[700px] bg-[radial-gradient(closest-side,rgba(176,141,87,.28),transparent)]" />
      <div className="container-px relative mx-auto grid max-w-content items-center gap-10 lg:grid-cols-2">
        <div>
          <h1 className="text-[clamp(2.6rem,6vw,5.8rem)] font-black leading-[0.95] tracking-tight text-paper">{tr("Escriba.")} <span className="font-serif font-normal italic text-gold">{tr("Vea su pieza.")}</span></h1>
          <p className="mt-4 max-w-md text-lg text-bone">{tr("Un boceto al instante. La versión final la termina nuestro equipo.")}</p>
          <div className="mt-8 space-y-3 rounded-[28px] border border-white/10 bg-white/[0.04] p-4">
            <input className={field} value={biz} onChange={(e) => setBiz(e.target.value)} placeholder={tr("Nombre de su negocio")} maxLength={32} aria-label={tr("Nombre de su negocio")} />
            <input className={field} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder={tr("¿Qué quiere anunciar?")} maxLength={70} aria-label={tr("¿Qué quiere anunciar?")} />
            <div className="flex flex-wrap gap-2">{FORMATS.map((x, i) => <button key={x.id} type="button" className={chip(i === f)} onClick={() => setF(i)}>{tr(x.id)}</button>)}</div>
            <div className="flex flex-wrap items-center gap-2">
              {STYLES.map((x, i) => <button key={x.id} type="button" className={chip(i === st)} onClick={() => setSt(i)}>{tr(x.id)}</button>)}
              <label className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-dashed border-gold px-5 text-sm font-bold text-paper">+ {tr("Su foto")}<input type="file" accept="image/*" className="sr-only" onChange={upload} /></label>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={WA + encodeURIComponent(brief)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full bg-paper px-7 text-sm font-black text-black">{tr("Pedir la versión final")} →</a>
              <button type="button" onClick={download} className="min-h-12 rounded-full border border-line px-6 text-sm font-bold text-paper">{tr("Descargar boceto")}</button>
            </div>
          </div>
        </div>
        <div className="flex justify-center">
          <canvas key={rev} ref={canvas} className="dev max-h-[78svh] w-auto max-w-full rounded-3xl shadow-[0_50px_100px_rgba(0,0,0,.6)]" />
        </div>
      </div>
    </section>
  );
}
