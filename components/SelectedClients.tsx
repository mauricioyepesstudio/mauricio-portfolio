import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { getVisibleClientLogos, getClientCaseStudyHref } from "@/lib/client-logos";
import { getProjects } from "@/lib/projects";

/**
 * Qué hacemos: marcas/casos visuales clicables.
 * Cada marca con caso real muestra la portada real de su caso + logo y abre
 * /portfolio/<slug>. Las marcas sin caso publicado (sin material real en
 * Behance/repo) muestran su logo y enlazan a /portfolio — sin caso inventado.
 * Esta sección reemplaza la galería Qué hacemos duplicada de la home.
 */
export default function SelectedClients() {
  const clients = getVisibleClientLogos();
  const projects = getProjects();

  return (
    <section className="border-t border-line py-14 md:py-20" id="clients">
      <div className="container-px mx-auto max-w-content">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow mb-3">Qué hacemos</p>
              <h2 className="font-sans text-[clamp(2.2rem,6vw,3.6rem)] font-semibold leading-[0.95] tracking-[-0.03em] text-paper">
                Marcas reales. <span className="font-serif italic text-gold">Toca una y mira el caso.</span>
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

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" role="list" aria-label="Marcas y casos">
          {clients.map((client, index) => {
            const caseHref = getClientCaseStudyHref(client);
            const project = client.caseStudySlug
              ? projects.find((p) => p.slug === client.caseStudySlug)
              : undefined;
            const cover = project?.heroImage;
            const href = caseHref ?? "/portfolio";

            return (
              <Reveal key={client.name} delay={(index % 3) * 0.05}>
                <div role="listitem">
                  <Link
                    href={href}
                    aria-label={caseHref ? `${client.name} — ver caso` : `${client.name} — ver todos los casos`}
                    className="group block overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0d] transition-all duration-500 hover:border-gold/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:rounded-[28px]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      {cover ? (
                        <>
                          <Image
                            src={cover}
                            alt={`${client.name} — portada del caso`}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
                        </>
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-[#141414] via-[#0d0d0d] to-[#1d180d]" />
                      )}

                      <div className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black transition-transform duration-500 group-hover:rotate-45">
                        <ArrowUpRight size={20} />
                      </div>

                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        {client.logo ? (
                          <span className="mb-3 inline-flex max-w-[180px] items-center rounded-xl bg-black/55 px-3 py-2 backdrop-blur-md">
                            <Image
                              src={client.logo}
                              alt={client.alt}
                              width={client.width ?? 240}
                              height={client.height ?? 80}
                              className="max-h-10 w-auto object-contain"
                            />
                          </span>
                        ) : null}
                        <h3 className="text-2xl font-semibold leading-[0.95] tracking-[-0.03em] text-white">
                          {client.name}
                        </h3>
                        <p className="mt-2 text-sm text-white/70">
                          {project ? project.category : "Ver todos los casos"}
                        </p>
                      </div>
                    </div>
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
