import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { getVisibleClientLogos, getClientCaseStudyHref } from "@/lib/client-logos";

/**
 * Qué hacemos: solo logos en blanco, limpios sobre fondo oscuro.
 * Sin imágenes de cases en el home (corrección de Mauricio 2026-12-23).
 * Cada logo enlaza a su caso real /portfolio/<slug>; las marcas sin caso
 * publicado enlazan a /portfolio — sin caso inventado.
 * Logo libre, sin cajas ni contenedores alrededor.
 */
/**
 * Normalización óptica (UX/UI): cada logo vive en la MISMA caja
 * (150×48 móvil / 170×56 desktop, object-contain, centrado) y se ajusta
 * por área visual, no solo por altura. Los logos compactos/altos
 * (Microbeau, Seafood, Real Group) se reducen; los muy anchos
 * (Resource Living, Pastelitos) se refuerzan levemente. Así ninguno
 * se ve más grande que otro en la grilla.
 */
const LOGO_OPTICAL_SCALE: Record<string, number> = {
  Microbeau: 0.82,
  "Seafood Delight": 0.82,
  "Real Group Entertainment": 0.86,
  "Consumo Supermarket": 0.92,
  "Oakley Colombia": 0.95,
  "Evenflo Colours": 1,
  "Grupo Nutresa": 1,
  "Revista Biker": 1,
  "Pastelitos Colombia": 1.05,
  "Resource Living": 1.08,
};

export default function SelectedClients() {
  const clients = getVisibleClientLogos();

  return (
    <section className="border-t border-line py-12 md:py-16" id="clients">
      <div className="container-px mx-auto max-w-content">
        <Reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow mb-3">Qué hacemos</p>
              <h2 className="font-sans text-[clamp(2rem,5vw,3.2rem)] font-semibold leading-[0.95] tracking-[-0.03em] text-paper">
                Marcas reales. <span className="font-serif italic text-gold">Toca un logo y mira el caso.</span>
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex min-h-11 items-center rounded-full border border-line px-6 py-3 text-sm text-paper transition hover:bg-paper hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              Ver todos los casos
            </Link>
          </div>
        </Reveal>

        <div
          className="grid grid-cols-2 border-l border-t border-white/10 sm:grid-cols-3 lg:grid-cols-5"
          role="list"
          aria-label="Marcas y casos"
        >
          {clients.map((client, index) => {
            const caseHref = getClientCaseStudyHref(client);
            const href = caseHref ?? "/portfolio";

            return (
              <Reveal key={client.name} delay={(index % 5) * 0.04}>
                <div role="listitem" className="h-full">
                  <Link
                    href={href}
                    aria-label={caseHref ? `${client.name} — ver caso` : `${client.name} — ver todos los casos`}
                    className="group relative flex h-full min-h-[132px] flex-col items-center justify-center gap-3 border-b border-r border-white/10 px-4 py-6 transition-colors duration-300 hover:bg-white/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold md:min-h-[148px]"
                  >
                    <ArrowUpRight
                      size={16}
                      className="absolute right-3 top-3 text-white/0 transition-all duration-300 group-hover:text-gold"
                    />
                    {client.logo ? (
                      <span className="flex h-12 w-[150px] items-center justify-center md:h-14 md:w-[170px]">
                        <Image
                          src={client.logo}
                          alt={client.alt}
                          width={client.width ?? 240}
                          height={client.height ?? 80}
                          style={{ transform: `scale(${LOGO_OPTICAL_SCALE[client.name] ?? 1})` }}
                          className="h-full w-full object-contain object-center opacity-90 brightness-0 invert transition-opacity duration-300 group-hover:opacity-100"
                        />
                      </span>
                    ) : null}
                    <span className="text-center">
                      <span className="block text-xs font-medium tracking-wide text-white/50 transition-colors duration-300 group-hover:text-white/80">
                        {client.name}
                      </span>
                      <span className="mt-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-gold/70 transition-colors duration-300 group-hover:text-gold">
                        {caseHref ? "Ver caso" : "Ver casos"}
                      </span>
                    </span>
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
