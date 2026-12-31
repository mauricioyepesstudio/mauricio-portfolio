"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useTr } from "@/components/i18n/Lang";

/**
 * Recorrido atado al scroll: la pantalla se queda fija y cada tramo avanza un
 * paso del cliente. Al final, columnas doradas suben con el desplazamiento.
 * Las pantallas son ilustrativas.
 */

const industries = [
  { name: "Construcción", ask: "Necesito estimado para remodelar la cocina", client: "Carlos R.", job: "Remodelación de cocina", price: "$8,400", visit: "Visita · mar 10:00" },
  { name: "Aire acondicionado", ask: "Mi aire dejó de enfriar", client: "Ana M.", job: "Reparación de A/C", price: "$380", visit: "Técnico · hoy 3:00" },
  { name: "Dental", ask: "Quiero una cita para implantes", client: "Luisa P.", job: "Evaluación de implantes", price: "$1,900", visit: "Cita · jue 9:30" },
  { name: "Mudanzas", ask: "Me mudo el sábado, ¿cuánto cuesta?", client: "Jorge T.", job: "Mudanza de 2 cuartos", price: "$720", visit: "Camión · sáb 8:00" },
];

const steps = [
  { name: "Te escribe", label: "WhatsApp", note: "Respuesta automática en español o inglés" },
  { name: "Queda registrado", label: "Clientes", note: "Ficha creada con nombre, teléfono y pedido" },
  { name: "Recibe tu precio", label: "Cotización", note: "Enviada con enlace para aprobar" },
  { name: "Se agenda", label: "Agenda", note: "Recordatorio enviado al cliente y a tu equipo" },
  { name: "Te paga", label: "Cobro", note: "Pago en línea registrado en su ficha" },
];

const BARS = [34, 46, 28, 58, 41, 66, 52, 74, 61, 85, 72, 96];

function Bar({ h, i, p }: { h: number; i: number; p: MotionValue<number> }) {
  const scaleY = useTransform(p, [i * 0.03, 0.45 + i * 0.045], [0.04, 1]);
  return (
    <motion.span
      style={{ height: `${h}%`, scaleY }}
      className="flex-1 origin-bottom bg-gradient-to-t from-[#3a2c14] via-[#b08d57] to-[#f1dfb4]"
    />
  );
}

export default function ScrollFlow() {
  const tr = useTr();
  const [ind, setInd] = useState(0);
  const [step, setStep] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const bars = useRef<HTMLDivElement>(null);
  const d = industries[ind];

  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setStep(Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length)))));
  const { scrollYProgress: rise } = useScroll({ target: bars, offset: ["start end", "end center"] });

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((i + 0.5) / steps.length) * (el.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  const rows: [string, string][] = [
    [tr("Cliente"), d.client],
    [tr("Trabajo"), tr(d.job)],
    [[tr("Teléfono"), "(305) •••-0142"], [tr("Precio"), d.price], [tr("Fecha"), tr(d.visit)], [tr("Total"), d.price]][Math.max(0, step - 1)] as [string, string],
  ];
  const status = ["", "Ficha nueva", "Por aprobar", "Confirmada", "Pagado"][step];

  return (
    <>
      <div ref={track} style={{ height: `${steps.length * 70}vh` }} className="relative mt-10">
        <div className="sticky top-0 flex h-svh min-h-[600px] items-center">
          <div className="container-px mx-auto w-full max-w-content pt-14">
            <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label={tr("Elige tu tipo de negocio")}>
              {industries.map((x, i) => (
                <button
                  key={x.name}
                  type="button"
                  aria-pressed={i === ind}
                  onClick={() => setInd(i)}
                  className={`min-h-11 shrink-0 rounded-full border px-5 text-sm font-bold transition ${i === ind ? "border-gold bg-gold text-black" : "border-line text-paper hover:border-gold"}`}
                >
                  {tr(x.name)}
                </button>
              ))}
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
              <ol className="self-center">
                {steps.map((s, i) => (
                  <li key={s.name} className="border-t border-line last:border-b">
                    <button
                      type="button"
                      aria-current={i === step ? "step" : undefined}
                      onClick={() => goTo(i)}
                      className={`flex w-full items-center gap-4 text-left font-black transition-all duration-500 ${i === step ? "py-3 text-2xl text-gold sm:text-4xl lg:py-6 lg:text-5xl" : "py-2 text-base text-bone/60 hover:text-paper lg:py-4 lg:text-xl"}`}
                    >
                      <span className="w-6 font-serif text-base text-bone">{i + 1}</span>
                      {tr(s.name)}
                    </button>
                    <span className={`grid transition-all duration-500 ${i === step ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                      <span className="overflow-hidden pl-10 text-sm leading-6 text-paper lg:text-lg">
                        <span className="block pb-3 lg:pb-6">{tr(s.note)}</span>
                      </span>
                    </span>
                  </li>
                ))}
              </ol>

              <div className="relative h-[270px] overflow-hidden rounded-3xl bg-gradient-to-b from-[#f1dfb4] via-[#b08d57] to-[#4a3719] sm:h-[340px] lg:h-[520px]">
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.div
                    key={`${ind}-${step}`}
                    initial={{ y: "110%", rotate: 3 }}
                    animate={{ y: 0, rotate: 0 }}
                    exit={{ y: "-110%", rotate: -3 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 flex items-center justify-center p-4 sm:p-10"
                  >
                    <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0d0c0a] p-4 text-paper shadow-2xl sm:p-7">
                      <div className="flex items-center justify-between">
                        <span aria-hidden className="flex gap-1.5">
                          {[0, 1, 2].map((i) => <i key={i} className="h-2.5 w-2.5 rounded-full bg-gold/60" />)}
                        </span>
                        <span className="text-[11px] font-black uppercase tracking-[0.24em] text-gold">{tr(steps[step].label)}</span>
                      </div>
                      {step === 0 ? (
                        <div className="mt-4 space-y-3 text-sm font-semibold sm:mt-6 sm:text-base">
                          <p className="w-[85%] rounded-2xl rounded-bl-sm bg-white/10 px-4 py-3">{tr(d.ask)}</p>
                          <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="ml-auto w-[85%] rounded-2xl rounded-br-sm bg-gold px-4 py-3 text-black"
                          >
                            {tr("Claro. ¿Qué día te queda bien?")}
                          </motion.p>
                        </div>
                      ) : (
                        <>
                          <p className="mt-4 text-2xl font-black sm:mt-6 sm:text-4xl">{step === 4 ? `${d.price} ${tr("recibido")}` : step === 3 ? tr(d.visit) : step === 2 ? d.price : d.client}</p>
                          <dl className="mt-3 text-sm sm:mt-5">
                            {rows.map(([a, b]) => (
                              <div key={a} className="flex justify-between gap-3 border-t border-white/10 py-1.5 sm:py-2.5">
                                <dt className="text-bone">{a}</dt>
                                <dd className="text-right font-bold">{b}</dd>
                              </div>
                            ))}
                          </dl>
                          <span className="mt-2 inline-block rounded-full border border-gold/50 px-3 py-1 text-xs font-bold text-gold sm:mt-4">{tr(status)}</span>
                        </>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            <p className="mt-3 text-xs text-bone">{tr("Ejemplo ilustrativo: nombres, precios y horarios no son de clientes reales.")}</p>
          </div>
        </div>
      </div>

      <div ref={bars} aria-hidden className="flex h-48 items-end gap-1 lg:h-72">
        {BARS.map((h, i) => <Bar key={i} h={h} i={i} p={rise} />)}
      </div>
    </>
  );
}
