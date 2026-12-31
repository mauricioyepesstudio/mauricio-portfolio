"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTr } from "@/components/i18n/Lang";

/**
 * El sistema como lo entiende quien contrata: una IA dedicada a su empresa,
 * configurada y supervisada por Real Group. Pides algo y ves lo que entrega.
 * Las pantallas son de ejemplo.
 */

type Kind = "brand" | "web" | "posts" | "list";
type Item = { group: "Crear" | "Manejar"; name: string; ask: string; reply: string; kind: Kind; rows?: [string, string][] };

const ITEMS: Item[] = [
  { group: "Crear", name: "Tu marca", ask: "Voy a abrir mi empresa y necesito una marca.", reply: "Aquí van el nombre, el logo y los colores para que elijas.", kind: "brand" },
  { group: "Crear", name: "Tu página web", ask: "Quiero que me encuentren en internet.", reply: "Tu página está lista para revisar, en español e inglés.", kind: "web" },
  { group: "Crear", name: "Tu contenido", ask: "Necesito publicar esta semana.", reply: "Preparé tus publicaciones. Apruébalas y salen.", kind: "posts" },
  { group: "Manejar", name: "Tus mensajes", ask: "No alcanzo a contestar todo.", reply: "Ya respondí. Te marco lo que necesita tu decisión.", kind: "list", rows: [["¿Cuánto cuesta?", "Respondido"], ["¿Tienen cita hoy?", "Respondido"], ["Quiero cambiar mi pedido", "Te necesita"]] },
  { group: "Manejar", name: "Tus clientes", ask: "¿A quién le debo llamada?", reply: "Estas tres personas esperan seguimiento.", kind: "list", rows: [["Pidió precio ayer", "Llamar"], ["Estimado sin respuesta", "Recordar"], ["Trabajo terminado", "Pedir reseña"]] },
  { group: "Manejar", name: "Tus cobros", ask: "Envía el precio y cobra el anticipo.", reply: "Enviado. El anticipo ya entró a tu cuenta.", kind: "list", rows: [["Estimado enviado", "Aprobado"], ["Anticipo", "Pagado"], ["Saldo", "Pendiente"]] },
  { group: "Manejar", name: "Tu agenda", ask: "Organiza mi semana.", reply: "Citas confirmadas y recordatorios enviados.", kind: "list", rows: [["Lunes 10:00", "Confirmada"], ["Miércoles 3:00", "Confirmada"], ["Viernes 9:00", "Por confirmar"]] },
];

function Result({ item }: { item: Item }) {
  const tr = useTr();
  if (item.kind === "brand")
    return (
      <div className="grid grid-cols-[1.3fr_1fr] gap-3">
        <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-xl bg-paper text-ink">
          <span className="font-serif text-4xl italic">{tr("tu marca")}</span>
          <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.4em]">{tr("Desde 2027")}</span>
        </div>
        <div className="grid grid-rows-4 overflow-hidden rounded-xl">
          {["#0a0a0a", "#b08d57", "#e9d9b0", "#f4f2ee"].map((c) => <i key={c} style={{ background: c }} />)}
        </div>
      </div>
    );
  if (item.kind === "web")
    return (
      <div className="overflow-hidden rounded-xl border border-white/10">
        <div className="flex gap-1.5 border-b border-white/10 px-3 py-2">{[0, 1, 2].map((i) => <i key={i} className="h-2 w-2 rounded-full bg-white/25" />)}</div>
        <div className="bg-gradient-to-br from-[#2b2110] to-[#0f0e0c] p-5">
          <p className="max-w-[14ch] text-2xl font-black leading-tight text-paper">{tr("Tu negocio, abierto las 24 horas.")}</p>
          <span className="mt-3 inline-block rounded-full bg-gold px-4 py-2 text-xs font-bold text-black">{tr("Reservar")}</span>
        </div>
        <div className="grid grid-cols-3 gap-2 p-3">{[0, 1, 2].map((i) => <i key={i} className="h-12 rounded-lg bg-white/[0.08]" />)}</div>
      </div>
    );
  if (item.kind === "posts")
    return (
      <ul className="grid grid-cols-3 gap-2">
        {["Lunes", "Miércoles", "Viernes"].map((d, i) => (
          <li key={d} className="flex aspect-[4/5] flex-col justify-end rounded-xl p-3" style={{ background: ["linear-gradient(160deg,#e9d9b0,#8d7045)", "linear-gradient(160deg,#2b2110,#b08d57)", "linear-gradient(160deg,#8d7045,#0f0e0c)"][i] }}>
            <span className="rounded-full bg-black/70 px-2 py-1 text-center text-[11px] font-bold text-paper">{tr(d)}</span>
          </li>
        ))}
      </ul>
    );
  return (
    <ul>
      {item.rows!.map(([a, b]) => (
        <li key={a} className="flex items-center justify-between gap-3 border-t border-white/10 py-3 text-sm">
          <span className="font-semibold text-paper">{tr(a)}</span>
          <span className="shrink-0 rounded-full border border-gold/40 px-3 py-1 text-xs font-bold text-gold">{tr(b)}</span>
        </li>
      ))}
    </ul>
  );
}

export default function AiSystem() {
  const tr = useTr();
  const reduce = useReducedMotion();
  const [at, setAt] = useState(0);
  const [touched, setTouched] = useState(false);
  const item = ITEMS[at];

  useEffect(() => {
    if (reduce || touched) return;
    const id = setInterval(() => setAt((n) => (n + 1) % ITEMS.length), 4200);
    return () => clearInterval(id);
  }, [reduce, touched]);

  return (
    <div className="container-px mx-auto mt-12 w-full max-w-content">
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <div className="space-y-5">
          {(["Crear", "Manejar"] as const).map((g) => (
            <div key={g}>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">{tr(g === "Crear" ? "Crear tu empresa" : "Manejar tu empresa")}</p>
              <div className="mt-3 flex flex-wrap gap-2 lg:flex-col">
                {ITEMS.map((x, i) => x.group === g && (
                  <button
                    key={x.name}
                    type="button"
                    aria-pressed={i === at}
                    onClick={() => { setAt(i); setTouched(true); }}
                    className={`min-h-11 rounded-full border px-5 text-left text-sm font-bold transition lg:rounded-xl lg:py-3 lg:text-lg ${i === at ? "border-gold bg-gold text-black" : "border-line text-paper hover:border-gold"}`}
                  >
                    {tr(x.name)}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-[#e9d9b0] via-[#8d7045] to-[#241a0c] p-3 sm:p-8">
          <div className="mx-auto max-w-xl rounded-2xl border border-white/10 bg-[#0f0e0c] p-5 shadow-2xl sm:p-7">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <span aria-hidden className="h-9 w-9 rounded-full bg-[conic-gradient(from_90deg,#e9d9b0,#b08d57,#3a2c14,#e9d9b0)]" />
              <p className="text-sm font-black text-paper">{tr("La IA de tu empresa")}</p>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={at} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.3 }} className="min-h-[360px] pt-4">
                <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-gold px-4 py-3 text-sm font-semibold text-black">{tr(item.ask)}</p>
                <p className="mt-3 w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-white/10 px-4 py-3 text-sm font-semibold text-paper">{tr(item.reply)}</p>
                <div className="mt-4"><Result item={item} /></div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm leading-6 text-bone">{tr("La configuramos para tu empresa y nuestro equipo la supervisa. Nada se publica ni se cobra sin tu aprobación. Pantallas de ejemplo.")}</p>
    </div>
  );
}
