"use client";

import { useTr } from "@/components/i18n/Lang";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

/**
 * Brief protagonista del home (2026-12-28): dinámico y claro.
 * 3 pasos guiados — 1) tu objetivo, 2) qué necesitas (con recomendación
 * según el objetivo), 3) tus datos y resumen vivo — y se envía por WhatsApp.
 * Sin precios inventados: piloto $299/30 días y Plan 360 por cotización,
 * con opción de pagos semanales.
 */

const goals = [
  {
    id: "clientes",
    title: "Conseguir más clientes",
    detail: "Que más gente te escriba y te compre.",
    recommends: ["contenido", "pauta", "atencion"],
  },
  {
    id: "citas",
    title: "Recibir más citas o pedidos",
    detail: "Llenar agenda o vender todos los días.",
    recommends: ["atencion", "contenido", "web"],
  },
  {
    id: "google",
    title: "Que me encuentren en Google",
    detail: "Aparecer cuando buscan lo que vendes.",
    recommends: ["web", "marca"],
  },
  {
    id: "atencion",
    title: "No perder clientes por no contestar",
    detail: "Atender y dar seguimiento ES/EN, siempre.",
    recommends: ["piloto", "crm"],
  },
  {
    id: "lanzar",
    title: "Lanzar mi empresa completa",
    detail: "Nombre, logo, web y redes desde cero.",
    recommends: ["plan360", "marca", "web"],
  },
] as const;

const needs = [
  { id: "marca", title: "Marca / logo", detail: "Nombre e identidad que se recuerda." },
  { id: "contenido", title: "Contenido y redes", detail: "Reels y publicaciones con un solo mensaje." },
  { id: "web", title: "Website / SEO", detail: "Que te encuentren y te escriban." },
  { id: "pauta", title: "Pauta (Meta / Google)", detail: "Anuncios medidos en clientes." },
  { id: "atencion", title: "Atención y seguimiento ES/EN", detail: "WhatsApp atendido sin perder a nadie." },
  { id: "crm", title: "CRM y automatizaciones", detail: "Cada cliente registrado y con seguimiento." },
  {
    id: "piloto",
    title: "Piloto Atención que no duerme",
    detail: "$299 / 30 días. Pruebas el sistema sin contrato largo.",
  },
  {
    id: "plan360",
    title: "Plan 360 completo",
    detail: "Todo el sistema, por cotización. Pagos semanales disponibles.",
  },
] as const;

const businessTypes = [
  "Negocio local / servicios",
  "Salud, belleza o bienestar",
  "Comida o retail",
  "Profesional independiente",
  "Estoy lanzando mi empresa",
  "Otro",
] as const;

const inputClass =
  "w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-paper placeholder:text-bone/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold";
const labelClass = "block text-xs uppercase tracking-[0.2em] text-gold";

export default function SystemBrief() {
  const tr = useTr();
  const [step, setStep] = useState(1);
  const [goalId, setGoalId] = useState<string>(goals[0].id);
  const [selected, setSelected] = useState<string[]>([...goals[0].recommends]);
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [businessType, setBusinessType] = useState<string>(businessTypes[0]);
  const [weekly, setWeekly] = useState(false);

  const goal = goals.find((g) => g.id === goalId) ?? goals[0];

  const chooseGoal = (id: string) => {
    setGoalId(id);
    const next = goals.find((g) => g.id === id);
    if (next) setSelected([...next.recommends]);
  };

  const toggle = (id: string) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((n) => n !== id) : [...prev, id],
    );

  const selectedTitles = needs
    .filter((n) => selected.includes(n.id))
    .map((n) => tr(n.title));

  const message = useMemo(() => {
    const lines = [
      tr("Hola Real Group, quiero cotizar el sistema para mi negocio."),
      name.trim() ? `${tr("Nombre")}: ${name.trim()}` : null,
      business.trim() ? `${tr("Negocio")}: ${business.trim()}` : null,
      `${tr("Tipo de negocio")}: ${tr(businessType)}`,
      `${tr("Objetivo")}: ${tr(goal.title)}`,
      `${tr("Necesito")}: ${selectedTitles.length ? selectedTitles.join(", ") : tr("quiero que me asesoren")}`,
      weekly ? tr("Me interesa la opción de pagos semanales.") : null,
    ].filter(Boolean);
    return lines.join("\n");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name, business, businessType, goal, selected, weekly, tr]);

  const href = `https://wa.me/17866041733?text=${encodeURIComponent(message)}`;

  const stepLabel = tr(["Tu objetivo", "Qué necesitas", "Tus datos"][step - 1]);

  return (
    <section id="brief" className="scroll-mt-28 border-t border-line py-16 md:py-24">
      <div className="container-px mx-auto max-w-content">
        <p className="eyebrow mb-4">{tr("Brief · 1 minuto")}</p>
        <h2 className="max-w-3xl font-sans text-[clamp(2.2rem,6vw,3.6rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-paper">
          {tr("Dinos qué quieres lograr.")}{" "}
          <span className="font-serif italic text-gold">{tr("Te cotizamos el sistema.")}</span>
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-7 text-bone">
          {tr("Tres pasos, sin vueltas. Al final tu brief se arma solo y se envía por tu WhatsApp. Plan 360 por cotización, con opción de pagos semanales.")}
        </p>

        {/* Progreso */}
        <div className="mt-10" aria-label={`${tr("Paso")} ${step}/3: ${stepLabel}`}>
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em]">
            <span className="text-gold">
              {tr("Paso")} {step}/3 · {stepLabel}
            </span>
            <span className="text-bone">{Math.round((step / 3) * 100)}%</span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gold transition-all duration-500"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        {step === 1 && (
          <fieldset className="mt-8">
            <legend className="text-xl font-semibold text-paper">
              {tr("¿Qué quieres lograr primero?")}
            </legend>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {goals.map((g) => {
                const active = goalId === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => chooseGoal(g.id)}
                    aria-pressed={active}
                    className={`min-h-11 rounded-3xl border p-5 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold ${
                      active
                        ? "border-gold bg-gold/10"
                        : "border-white/10 hover:border-gold/60"
                    }`}
                  >
                    <span className="flex items-start justify-between gap-3">
                      <span className="text-base font-semibold leading-6 text-paper">
                        {tr(g.title)}
                      </span>
                      {active && <Check size={18} className="shrink-0 text-gold" aria-hidden="true" />}
                    </span>
                    <span className="mt-2 block text-sm leading-6 text-bone">{tr(g.detail)}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <fieldset className="mt-8">
            <legend className="text-xl font-semibold text-paper">
              {tr("Para")} “{tr(goal.title).toLowerCase()}”, {tr("esto es lo que recomendamos.")}
              <span className="mt-1 block text-sm font-normal leading-6 text-bone">
                {tr("Ya viene marcado. Quita o agrega lo que quieras.")}
              </span>
            </legend>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {needs.map((need) => {
                const active = selected.includes(need.id);
                const recommended = (goal.recommends as readonly string[]).includes(need.id);
                return (
                  <button
                    key={need.id}
                    type="button"
                    onClick={() => toggle(need.id)}
                    aria-pressed={active}
                    className={`min-h-11 rounded-3xl border p-5 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold ${
                      active
                        ? "border-gold bg-gold/10"
                        : "border-white/10 hover:border-gold/60"
                    }`}
                  >
                    <span className="flex items-start justify-between gap-3">
                      <span className="text-base font-semibold leading-6 text-paper">
                        {tr(need.title)}
                      </span>
                      {active && <Check size={18} className="shrink-0 text-gold" aria-hidden="true" />}
                    </span>
                    <span className="mt-2 block text-sm leading-6 text-bone">{tr(need.detail)}</span>
                    {recommended && (
                      <span className="mt-3 inline-block text-[11px] font-medium uppercase tracking-[0.14em] text-gold">
                        {tr("Recomendado para tu objetivo")}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            {selected.length === 0 && (
              <p className="mt-4 text-sm leading-6 text-bone">
                {tr("Sin problema: en el brief pedimos que te asesoremos.")}
              </p>
            )}
          </fieldset>
        )}

        {step === 3 && (
          <div className="mt-8">
            <h3 className="text-xl font-semibold text-paper">{tr("¿Quién eres?")}</h3>
            <div className="mt-5 grid gap-6 md:grid-cols-2">
              <div>
                <label htmlFor="brief-name" className={labelClass}>
                  {tr("Tu nombre")}
                </label>
                <input
                  id="brief-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={tr("Nombre")}
                  autoComplete="name"
                  className={`mt-3 ${inputClass}`}
                />
              </div>
              <div>
                <label htmlFor="brief-business" className={labelClass}>
                  {tr("Tu negocio")}
                </label>
                <input
                  id="brief-business"
                  value={business}
                  onChange={(e) => setBusiness(e.target.value)}
                  placeholder={tr("Nombre del negocio")}
                  autoComplete="organization"
                  className={`mt-3 ${inputClass}`}
                />
              </div>
              <div>
                <label htmlFor="brief-type" className={labelClass}>
                  {tr("Tipo de negocio")}
                </label>
                <select
                  id="brief-type"
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  className={`mt-3 ${inputClass}`}
                >
                  {businessTypes.map((b) => (
                    <option key={b} value={b} className="bg-black">
                      {tr(b)}
                    </option>
                  ))}
                </select>
              </div>
              <label className="flex min-h-11 cursor-pointer items-center gap-3 self-end rounded-2xl border border-gold/40 px-4 py-3 text-paper">
                <input
                  type="checkbox"
                  checked={weekly}
                  onChange={(e) => setWeekly(e.target.checked)}
                  className="h-5 w-5 shrink-0 accent-[#b08d57]"
                />
                <span className="text-sm leading-6">
                  {tr("Me interesa la opción de pagos semanales")}
                </span>
              </label>
            </div>

            <div className="mt-8">
              <p className={labelClass}>{tr("Esto es lo que vas a enviar")}</p>
              <pre className="mt-3 whitespace-pre-wrap rounded-2xl border border-white/10 bg-black/40 p-4 font-sans text-sm leading-6 text-bone">
                {message}
              </pre>
            </div>
          </div>
        )}

        {/* Navegación del brief */}
        <div className="mt-10 flex flex-wrap items-center gap-4">
          {step > 1 && (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-medium text-paper transition hover:border-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <ArrowLeft size={16} aria-hidden="true" /> {tr("Atrás")}
            </button>
          )}
          {step < 3 ? (
            <button
              type="button"
              onClick={() => setStep(step + 1)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-paper px-8 py-4 text-sm font-medium text-black transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              {tr(step === 1 ? "Ver qué necesito" : "Casi listo")} <ArrowRight size={16} aria-hidden="true" />
            </button>
          ) : (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-paper px-8 py-4 text-sm font-medium text-black transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              {tr("Enviar brief por WhatsApp")}
            </a>
          )}
          <span className="text-sm text-bone">
            {tr("Sin compromiso. Te respondemos con cotización cerrada.")}
          </span>
        </div>
      </div>
    </section>
  );
}
