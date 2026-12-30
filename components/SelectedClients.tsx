import { T } from "@/components/i18n/Lang";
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
 * Tamaños por logo medidos sobre el archivo real (sin padding interno:
 * la tinta ocupa ~100% del archivo; el problema era la caja única
 * 150×48, que hacía tocar los bordes a los wordmarks anchos y dejaba
 * diminutos a los compactos). Cada logo tiene ancho visual propio:
 * ~55–67% del ancho de la celda móvil (390px, 2 columnas), centrado,
 * con aire a los lados. QA visual en grid-mobile-390.png /
 * grid-desktop-1280.png (real-group-logos-qa) antes de entregar.
 * iw/ih = dimensiones reales del archivo para no deformar.
 */
const LOGO_SIZE: Record<string, { cls: string; iw: number; ih: number }> = {
  Microbeau: { cls: "w-[96px] md:w-[130px]", iw: 192, ih: 136 },
  "Grupo Nutresa": { cls: "w-[112px] md:w-[151px]", iw: 328, ih: 98 },
  "Evenflo Colours": { cls: "w-[112px] md:w-[151px]", iw: 309, ih: 94 },
  "Resource Living": { cls: "w-[118px] md:w-[159px]", iw: 364, ih: 65 },
  "Oakley Colombia": { cls: "w-[106px] md:w-[143px]", iw: 292, ih: 110 },
  "Real Group Entertainment": { cls: "w-[108px] md:w-[146px]", iw: 347, ih: 114 },
  "Consumo Supermarket": { cls: "w-[102px] md:w-[138px]", iw: 306, ih: 128 },
  "Pastelitos Colombia": { cls: "w-[114px] md:w-[154px]", iw: 382, ih: 86 },
  "Revista Biker": { cls: "w-[112px] md:w-[151px]", iw: 336, ih: 97 },
  "Seafood Delight": { cls: "w-[96px] md:w-[130px]", iw: 1425, ih: 1037 },
};

export default function SelectedClients() {
  const clients = getVisibleClientLogos();

  return (
    <section className="border-t border-line py-12 md:py-16" id="work">
      <div className="container-px mx-auto max-w-content">
        <Reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow mb-3"><T k="Qué hacemos" /></p>
              <h2 className="font-sans text-[clamp(2rem,5vw,3.2rem)] font-semibold leading-[0.95] tracking-[-0.03em] text-paper">
                <T k="Marcas reales." /> <span className="font-serif italic text-gold"><T k="Toca un logo y mira el caso." /></span>
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex min-h-11 items-center rounded-full border border-line px-6 py-3 text-sm text-paper transition hover:bg-paper hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <T k="Ver todos los casos" />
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
                    aria-label={caseHref ? `${client.name} — ver caso` : `${client.name} — ver portafolio`}
                    className="group relative flex h-full min-h-[168px] flex-col items-center justify-center gap-3 border-b border-r border-white/10 px-4 py-6 transition-colors duration-300 hover:bg-white/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold md:min-h-[190px]"
                  >
                    <ArrowUpRight
                      size={16}
                      className="absolute right-3 top-3 text-white/0 transition-all duration-300 group-hover:text-gold"
                    />
                    {client.logo ? (
                      <span className="flex h-[76px] items-center justify-center md:h-[92px]">
                        <Image
                          src={client.logo}
                          alt={client.alt}
                          width={LOGO_SIZE[client.name]?.iw ?? client.width ?? 240}
                          height={LOGO_SIZE[client.name]?.ih ?? client.height ?? 80}
                          className={`${LOGO_SIZE[client.name]?.cls ?? "w-[108px] md:w-[146px]"} h-auto max-h-[76px] object-contain object-center opacity-90 brightness-0 invert transition-opacity duration-300 group-hover:opacity-100 md:max-h-[92px]`}
                        />
                      </span>
                    ) : null}
                    <span className="text-center">
                      <span className="block text-xs font-medium tracking-wide text-white/50 transition-colors duration-300 group-hover:text-white/80">
                        {client.name}
                      </span>
                      <span className="mt-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-gold/70 transition-colors duration-300 group-hover:text-gold">
                        <T k={caseHref ? "Ver caso" : "Ver portafolio"} />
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
