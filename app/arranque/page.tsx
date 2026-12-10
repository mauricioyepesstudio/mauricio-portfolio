import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { contactHref } from "@/lib/services";

export const metadata = pageMetadata({
  title: "Arranque fundador · $840 | Real Group Studio",
  description:
    "Para negocios hispanos del sur de Florida: página para captar clientes, perfil de Google revisado, 12 piezas con tu marca y campaña de Meta lista. $1,200 un solo pago; $840 para los 3 primeros negocios.",
  path: "/arranque",
});

// Precios y alcance: los de la landing del Servicio IA (plan-de-venta, 21-nov-2026). No agregar cifras sin fuente.
const price = { regular: "$1,200", founder: "$840", spots: 3 } as const;

const includes = [
  "Una página en español para captar clientes, con formulario y medición",
  "Revisión y orden de tu perfil de Google",
  "12 piezas creativas con tu marca",
  "Campaña de Facebook e Instagram configurada en tu propia cuenta; tú la apruebas antes de salir",
  "Un manual corto para que sepas manejar lo que te entregamos",
] as const;

const steps = [
  ["Semana 1", "Diagnóstico", "Revisamos de dónde vienen hoy tus clientes, tu Google y tus redes."],
  ["Semana 1–2", "Montaje", "Página, medición, piezas y campaña, listas para que las revises."],
  ["Entrega", "Tú apruebas", "Nada se publica sin tu visto bueno. Te dejamos todo en tus cuentas."],
] as const;

const whatsapp = `https://wa.me/17543675068?text=${encodeURIComponent("Hola, quiero saber más del Arranque fundador de $840.")}`;
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";

export default function ArranquePage() {
  return (
    <div lang="es" className="container-px mx-auto max-w-content pb-24 pt-32 sm:pt-40 md:pb-40">
      <header>
        <p className="eyebrow">Real Group Studio · Oferta fundador</p>
        <h1 className="mt-5 max-w-4xl font-serif text-[clamp(2.5rem,7vw,5.5rem)] leading-[1.02] text-paper">
          Que te encuentren<br />fuera de Google Maps.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-bone">
          Para negocios hispanos del sur de Florida que ya tienen clientes contentos, pero no una página
          propia que convierta visitas en llamadas.
        </p>
      </header>

      <section aria-labelledby="price-heading" className="mt-16 grid gap-10 border-y border-line py-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <h2 id="price-heading" className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Arranque</h2>
          <p className="mt-5 font-serif text-[clamp(3.5rem,10vw,6.5rem)] leading-none text-paper">{price.founder}</p>
          <p className="mt-3 text-base text-bone">
            Un solo pago. Precio normal <s aria-label={`antes ${price.regular}`}>{price.regular}</s>; el precio fundador es para los {price.spots} primeros negocios.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a href={whatsapp} className={`inline-flex min-h-12 items-center gap-3 rounded-full bg-gold px-7 font-semibold text-ink transition hover:bg-paper ${focus}`}>
              Escribir por WhatsApp <ArrowRight size={18} aria-hidden="true" />
            </a>
            <Link href={contactHref("arranque")} className={`inline-flex min-h-12 items-center border-b border-gold text-bone hover:text-paper ${focus}`}>
              Prefiero el formulario
            </Link>
          </div>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-paper">Qué incluye</h3>
          <ul className="mt-6 space-y-4">
            {includes.map(item => (
              <li key={item} className="flex gap-3 leading-7 text-bone">
                <Check size={18} className="mt-1.5 shrink-0 text-gold" aria-hidden="true" />{item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="steps-heading" className="mt-20">
        <h2 id="steps-heading" className="font-serif text-3xl text-paper sm:text-4xl">Cómo trabajamos</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {steps.map(([when, title, detail]) => (
            <li key={title} className="border-t border-gold/60 pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{when}</p>
              <h3 className="mt-3 text-xl font-semibold text-paper">{title}</h3>
              <p className="mt-2 leading-7 text-bone">{detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="work-heading" className="mt-20 border-t border-line pt-12">
        <h2 id="work-heading" className="font-serif text-3xl text-paper sm:text-4xl">Quién lo hace</h2>
        <p className="mt-4 max-w-3xl leading-8 text-bone">
          Mauricio Yepes, Art Director y diseñador senior bilingüe en el sur de Florida. Ha dirigido campañas
          de captación, redes, email y video para marcas como Microbeau, Evenflo, Get Lost y Seafood Delight.
        </p>
        <Link href="/portfolio" className={`mt-6 inline-flex min-h-11 items-center gap-2 border-b border-gold font-semibold text-paper hover:text-gold ${focus}`}>
          Ver el trabajo <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </section>

      <p className="mt-16 max-w-3xl border-l-2 border-gold pl-5 text-sm leading-7 text-bone">
        El presupuesto de anuncios lo pagas directo a Meta, aparte del Arranque. Dominio, hosting y otras
        herramientas se cotizan por separado. No prometemos cifras: los resultados dependen de tu negocio,
        tu oferta y tu presupuesto. Factura a nombre de Real Group Entertainment LLC.
      </p>
    </div>
  );
}
