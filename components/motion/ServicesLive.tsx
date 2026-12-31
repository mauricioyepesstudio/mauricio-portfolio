"use client";

import { useEffect, useRef, useState } from "react";
import { useTr } from "@/components/i18n/Lang";

/** Servicios como un tablero que cobra vida: cada uno muestra su trabajo en movimiento. */
const P = "/projects";
const LIST = ["Diseño gráfico", "Fotografía", "Video", "UX/UI y desarrollo", "IA y automatizaciones"];
const LINES = ["Su marca, completa y coherente.", "Su producto, como para antojarse.", "Piezas que se mueven y suenan.", "Una web que sí vende.", "Responde y hace seguimiento por usted."];
const WA = "https://wa.me/17866041733?text=";
const Img = ({ src, className = "", style }: { src: string; className?: string; style?: React.CSSProperties }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={`/_next/image?url=${encodeURIComponent(src)}&w=828&q=85`} alt="" className={`h-full w-full object-cover ${className}`} style={style} />
);

function Stage({ n, tr }: { n: number; tr: (s: string) => string }) {
  const d = (k: number) => ({ animationDelay: `${k * 0.14}s` });
  if (n === 0) return (
    <div className="grid h-full grid-cols-4 grid-rows-3 gap-3">
      <div className="pop col-span-2 row-span-3 overflow-hidden rounded-2xl" style={d(0)}><Img src={`${P}/getlost/brand/hero/getlost-brand-hero.webp`} className="!object-contain bg-black" /></div>
      {["#b08d57", "#f4f2ee", "#2b2fa3", "#6d3fa8"].map((c, i) => <div key={c} className="pop rounded-2xl" style={{ background: c, ...d(i + 1) }} />)}
      <div className="pop col-span-2 flex items-center justify-center rounded-2xl bg-white/5 font-serif text-6xl italic text-paper" style={d(5)}>Aa</div>
    </div>
  );
  if (n === 1) return (
    <div className="grid h-full grid-cols-3 gap-3">
      {[`${P}/evenflo/blonde-to-brunette-campaign/social/posts/evenflo-b2b-social-post-1.jpg`, `${P}/getlost/new-products/hero/getlost-new-products-hero.webp`, `${P}/resource-living/campaigns/02-pool-leads/social/sep-2026/pools-backyard-post.jpg`].map((s, i) => (
        <div key={s} className="develop overflow-hidden rounded-2xl" style={d(i * 3)}><Img src={s} /></div>
      ))}
    </div>
  );
  if (n === 2) return (
    <div className="flex h-full flex-col gap-3">
      <div className="pop min-h-0 flex-1 overflow-hidden rounded-2xl bg-black"><video src={`${P}/resource-living/campaigns/07-get-3-free-estimates-2026/video/painting-reel.mp4`} autoPlay muted loop playsInline className="h-full w-full object-contain" /></div>
      <div className="relative flex h-14 gap-1 overflow-hidden rounded-xl bg-white/5 p-1.5">
        {[3, 2, 4, 2, 3, 2].map((f, i) => <span key={i} className="pop rounded-md bg-gold/60" style={{ flex: f, ...d(i) }} />)}
        <span className="playhead absolute inset-y-0 w-0.5 bg-paper" />
      </div>
    </div>
  );
  if (n === 3) return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0f]">
      <div className="flex gap-1.5 p-3">{[0, 1, 2].map((i) => <i key={i} className="h-2.5 w-2.5 rounded-full bg-white/25" />)}</div>
      <div className="min-h-0 flex-1 overflow-hidden"><Img src={`${P}/getlost/web/web-page-home.webp`} className="scrollpage object-top" /></div>
    </div>
  );
  return (
    <div className="grid h-full gap-4 md:grid-cols-2">
      <div className="flex flex-col justify-center gap-3 rounded-2xl bg-white/5 p-4 text-sm font-semibold">
        {[["me", "Hola, ¿tienen cita mañana?"], ["ai", "Sí: 10:00 o 3:00. ¿Cuál prefieres?"], ["me", "A las 3."], ["ai", "Agendado. Te envío el recordatorio."]].map(([w, t], i) => (
          <p key={t} className={`pop w-fit max-w-[90%] rounded-2xl px-4 py-2.5 ${w === "me" ? "self-end bg-gold text-black" : "bg-white/10 text-paper"}`} style={d(i * 5)}>{tr(t)}</p>
        ))}
      </div>
      <div className="hidden flex-col justify-center md:flex">
        {["Mensaje recibido", "Respuesta enviada", "Cita en el calendario", "Recordatorio programado"].map((t, i) => (
          <div key={t} className="pop flex flex-col items-center" style={d(i * 5 + 2)}>
            {i > 0 && <span className="h-6 w-0.5 bg-gold" />}
            <span className="w-full rounded-xl border border-gold/50 px-4 py-3 text-center text-sm font-bold text-paper">{tr(t)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ServicesLive() {
  const tr = useTr();
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(0);
  const [seen, setSeen] = useState(false);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen || !auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setOn((v) => (v + 1) % LIST.length), 5200);
    return () => window.clearInterval(id);
  }, [seen, auto]);

  return (
    <section ref={ref} id="servicios" className="relative overflow-hidden bg-ink py-20 lg:py-28">
      <style>{`
@keyframes pop{from{opacity:0;transform:translateY(24px) scale(.94)}}
@keyframes develop{from{filter:blur(22px) saturate(0);opacity:.2;transform:scale(1.08)}}
@keyframes scrollpage{0%,10%{object-position:50% 0}90%,100%{object-position:50% 100%}}
@keyframes playhead{from{left:0}to{left:100%}}
@keyframes spin-light{to{transform:rotate(1turn)}}
.pop{animation:pop .7s cubic-bezier(.2,.9,.2,1) both}.develop{animation:develop 1.5s ease both}
.scrollpage{animation:scrollpage 5s ease-in-out both}.playhead{animation:playhead 5s linear infinite}
.lit{position:relative;overflow:hidden;isolation:isolate}
.lit:before{content:"";position:absolute;inset:-150% -20%;z-index:-2;background:conic-gradient(from 0deg,transparent 0 70%,#e8c988 82%,#fff 86%,transparent 92%);animation:spin-light 4s linear infinite}
.lit:after{content:"";position:absolute;inset:2px;z-index:-1;border-radius:999px;background:#0a0a0a}
@media(prefers-reduced-motion:reduce){.pop,.develop,.scrollpage,.playhead,.lit:before{animation:none}}`}</style>
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(176,141,87,.35),transparent)]" />
      <div className="container-px relative mx-auto max-w-content">
        <h2 className="text-center text-[clamp(2.4rem,6vw,5.5rem)] font-black leading-[0.96] tracking-tight text-paper">{tr("Una agencia.")} <span className="font-serif font-normal italic text-gold">{tr("Cinco motores.")}</span></h2>
        <div className="mt-10 grid gap-3 rounded-[32px] border border-white/10 bg-white/[0.04] p-3 backdrop-blur lg:grid-cols-[280px_1fr] lg:p-4">
          <ul className="flex flex-wrap gap-2 lg:flex-col">
            {LIST.map((s, i) => (
              <li key={s}>
                <button type="button" aria-pressed={i === on} onClick={() => { setAuto(false); setOn(i); }} className={`min-h-11 w-full rounded-full px-5 py-2 text-left text-sm font-bold transition-all duration-500 ${i === on ? "bg-gold text-black lg:translate-x-2" : "text-bone hover:bg-white/5"}`}>{tr(s)}</button>
              </li>
            ))}
          </ul>
          <div className="min-w-0 rounded-3xl bg-black/50 p-3 lg:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p key={on} className="pop text-lg font-black text-paper md:text-2xl">{tr(LINES[on])}</p>
              <a href={WA + encodeURIComponent(LIST[on])} target="_blank" rel="noopener noreferrer" className="lit inline-flex min-h-11 items-center rounded-full px-6 text-sm font-bold text-paper">✦ {tr("Cotizar este servicio")}</a>
            </div>
            <div key={`s${on}`} className="mt-4 h-[420px] lg:h-[500px]">{seen && <Stage n={on} tr={tr} />}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
