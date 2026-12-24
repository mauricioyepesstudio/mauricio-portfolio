"use client";

import { useMemo, useState } from "react";

const businessTypes = [
  "Negocio local / servicios",
  "Salud, belleza o bienestar",
  "Comida o retail",
  "Profesional independiente",
  "Estoy lanzando mi empresa",
  "Otro",
] as const;

const goals = [
  "Conseguir más clientes",
  "Recibir más citas o pedidos",
  "Que me encuentren en Google",
  "Atender y dar seguimiento sin perder clientes",
  "Lanzar mi empresa completa",
] as const;

const needs = [
  "Marca / logo",
  "Contenido y redes",
  "Website / SEO",
  "Pauta (Meta / Google)",
  "Atención y seguimiento ES/EN",
  "CRM y automatizaciones",
  "Piloto Atención que no duerme ($299 / 30 días)",
  "Plan 360 completo (por cotización)",
] as const;

const inputClass =
  "w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-paper placeholder:text-bone/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold";
const labelClass = "block text-xs uppercase tracking-[0.2em] text-gold";

export default function SystemBrief() {
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [businessType, setBusinessType] = useState<string>(businessTypes[0]);
  const [goal, setGoal] = useState<string>(goals[0]);
  const [selected, setSelected] = useState<string[]>([needs[6]]);
  const [weekly, setWeekly] = useState(false);

  const toggle = (need: string) =>
    setSelected((prev) =>
      prev.includes(need) ? prev.filter((n) => n !== need) : [...prev, need],
    );

  const message = useMemo(() => {
    const lines = [
      "Hola Real Group, quiero cotizar el sistema para mi negocio.",
      name.trim() ? `Nombre: ${name.trim()}` : null,
      business.trim() ? `Negocio: ${business.trim()}` : null,
      `Tipo de negocio: ${businessType}`,
      `Objetivo: ${goal}`,
      `Necesito: ${selected.length ? selected.join(", ") : "quiero que me asesoren"}`,
      weekly ? "Me interesa la opción de pagos semanales." : null,
    ].filter(Boolean);
    return lines.join("\n");
  }, [name, business, businessType, goal, selected, weekly]);

  const href = `https://wa.me/17866041733?text=${encodeURIComponent(message)}`;

  return (
    <div className="mt-16 border-t border-line pt-10">
      <p className="text-xs uppercase tracking-[0.2em] text-gold">
        Brief · 1 minuto
      </p>
      <h3 className="mt-4 text-2xl font-semibold text-paper">
        Cuéntanos tu objetivo y te cotizamos el sistema
      </h3>
      <p className="mt-4 max-w-2xl text-base leading-7 text-bone">
        Marca, contenido, web, pauta y atención con seguimiento ES/EN,
        conectados en un solo sistema. El Plan 360 es por cotización, con
        opción de pagos semanales. Sin backend: tu brief se arma aquí y se
        envía por tu WhatsApp.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="brief-name" className={labelClass}>
            Tu nombre
          </label>
          <input
            id="brief-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nombre"
            autoComplete="name"
            className={`mt-3 ${inputClass}`}
          />
        </div>
        <div>
          <label htmlFor="brief-business" className={labelClass}>
            Tu negocio
          </label>
          <input
            id="brief-business"
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
            placeholder="Nombre del negocio"
            autoComplete="organization"
            className={`mt-3 ${inputClass}`}
          />
        </div>
        <div>
          <label htmlFor="brief-type" className={labelClass}>
            Tipo de negocio
          </label>
          <select
            id="brief-type"
            value={businessType}
            onChange={(e) => setBusinessType(e.target.value)}
            className={`mt-3 ${inputClass}`}
          >
            {businessTypes.map((t) => (
              <option key={t} value={t} className="bg-black">
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="brief-goal" className={labelClass}>
            Tu objetivo
          </label>
          <select
            id="brief-goal"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className={`mt-3 ${inputClass}`}
          >
            {goals.map((g) => (
              <option key={g} value={g} className="bg-black">
                {g}
              </option>
            ))}
          </select>
        </div>
      </div>

      <fieldset className="mt-8">
        <legend className={labelClass}>¿Qué necesitas?</legend>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {needs.map((need) => (
            <label
              key={need}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-2xl border border-white/10 px-4 py-3 text-paper transition hover:border-gold/60"
            >
              <input
                type="checkbox"
                checked={selected.includes(need)}
                onChange={() => toggle(need)}
                className="h-5 w-5 shrink-0 accent-[#b08d57]"
              />
              <span className="text-sm leading-6">{need}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-4 flex min-h-11 cursor-pointer items-center gap-3 rounded-2xl border border-gold/40 px-4 py-3 text-paper">
        <input
          type="checkbox"
          checked={weekly}
          onChange={(e) => setWeekly(e.target.checked)}
          className="h-5 w-5 shrink-0 accent-[#b08d57]"
        />
        <span className="text-sm leading-6">
          Me interesa la opción de pagos semanales
        </span>
      </label>

      <div className="mt-8 md:flex md:items-end md:justify-between md:gap-12">
        <pre className="max-w-2xl whitespace-pre-wrap rounded-2xl border border-white/10 bg-black/40 p-4 font-sans text-sm leading-6 text-bone">
          {message}
        </pre>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex shrink-0 items-center justify-center rounded-full bg-paper px-8 py-4 text-sm font-medium text-black transition hover:scale-105 md:mt-0"
        >
          Enviar brief por WhatsApp
        </a>
      </div>
    </div>
  );
}
