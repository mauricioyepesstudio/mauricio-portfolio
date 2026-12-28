import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import ProjectNavigation from "@/components/ProjectNavigation";
import ProjectVideoPlayer from "@/components/ProjectVideoPlayer";
import { clientLogos } from "@/lib/client-logos";
import type { Brand } from "@/lib/projects/types";

export type ShowcasePiece = { src: string; alt: string; label?: string };
export type ShowcaseGroup = { title: string; pieces: ShowcasePiece[] };
export type ShowcaseCampaign = {
  slug: string;
  eyebrow?: string;
  title: string;
  /** Qué se hizo, máximo 2 líneas visibles. */
  context: string;
  hero?: ShowcasePiece;
  pieces: ShowcasePiece[];
  /** Piezas seccionadas por tipo: Empaques, Sell Sheet, Website, Videos, Stories, Posts, Newsletters… */
  groups?: ShowcaseGroup[];
  videos?: { src: string; poster?: string; caption?: string; orientation?: "landscape" | "vertical" }[];
  behanceUrl?: string;
};

type Props = {
  project: Brand;
  heroImage?: string;
  campaigns: ShowcaseCampaign[];
  previous?: { slug: string; title: string };
  next?: { slug: string; title: string };
};

const firstSentence = (text: string) => text.split(/(?<=[.!?])\s/)[0] ?? text;

function Piece({ piece, large = false }: { piece: ShowcasePiece; large?: boolean }) {
  return (
    <figure className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111] sm:rounded-[28px]">
      <div className={`relative w-full ${large ? "aspect-[16/10]" : "aspect-[4/5]"}`}>
        <Image
          src={piece.src}
          alt={piece.alt}
          fill
          sizes={large ? "(max-width:1024px) 94vw, 1200px" : "(max-width:640px) 92vw, (max-width:1024px) 46vw, 31vw"}
          className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.04]"
        />
      </div>
      {piece.label ? (
        <figcaption className="absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur">
          {piece.label}
        </figcaption>
      ) : null}
    </figure>
  );
}

/**
 * Formato único de caso: logo + una frase + resultado, y cada campaña
 * separada con 2 líneas de qué se hizo y sus piezas (6 visibles, resto
 * expandible). Sin muro de texto al principio ni scroll infinito.
 */
export default function CaseShowcase({ project, heroImage, campaigns, previous, next }: Props) {
  const logo = clientLogos.find((entry) => entry.caseStudySlug === project.slug)?.logo;
  const hero = heroImage || project.heroImage;

  return (
    <article className="pb-24 pt-28 sm:pt-36 md:pb-40">
      <div className="container-px max-w-content mx-auto">
        <Reveal>
          <Link href="/portfolio" className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm text-bone transition-colors hover:text-paper">
            <ArrowLeft size={16} /> All Case Studies
          </Link>
        </Reveal>

        {/* Logo · frase · resultado */}
        <Reveal>
          <header
            className="relative overflow-hidden rounded-2xl border border-white/10 sm:rounded-[36px]"
            style={{ background: `linear-gradient(135deg, ${project.cover.from}, ${project.cover.to})` }}
          >
            {hero ? (
              <>
                <Image src={hero} alt={project.title} fill priority sizes="100vw" className="object-cover opacity-45" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10" />
              </>
            ) : null}
            <div className="relative z-10 flex min-h-[440px] flex-col justify-end p-6 sm:min-h-[520px] sm:p-10 lg:p-14">
              {logo ? (
                // Logo real, libre, sin caja ni contenedor.
                <Image src={logo} alt={`${project.title} logo`} width={220} height={80} className="mb-6 h-14 w-auto max-w-[220px] object-contain object-left brightness-0 invert sm:h-16" />
              ) : (
                <p className="mb-6 text-sm uppercase tracking-[0.35em] text-white/80">{project.client}</p>
              )}
              <h1 className="max-w-[16ch] text-[clamp(2.75rem,7vw,6rem)] font-semibold leading-[0.94] tracking-[-0.045em] text-white">
                {project.title}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/90 sm:text-xl">{firstSentence(project.excerpt)}</p>
              <p className="mt-4 max-w-2xl border-l-2 border-gold pl-4 text-base leading-7 text-white/85">
                <span className="font-semibold text-gold">Resultado: </span>
                {firstSentence(project.result)}
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {project.deliverables.slice(0, 6).map((item) => (
                  <span key={item} className="rounded-full border border-white/25 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-white/85">
                    {item}
                  </span>
                ))}
                {project.behanceUrl ? (
                  <a href={project.behanceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full bg-gold px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-black">
                    Ver piezas en Behance <ArrowUpRight size={13} />
                  </a>
                ) : null}
                {(project.behanceProjects ?? []).map((bp) => (
                  <a key={bp.url} href={bp.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full bg-gold px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-black">
                    {bp.title}{bp.inferred ? " (inferido)" : ""} <ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
            </div>
          </header>
        </Reveal>

        {/* Índice de campañas */}
        {campaigns.length > 1 ? (
          <nav aria-label="Campañas" className="sticky top-24 z-20 mt-8 flex gap-2 overflow-x-auto rounded-full border border-white/10 bg-black/80 p-2 backdrop-blur">
            {campaigns.map((campaign, index) => (
              <a key={campaign.slug} href={`#${campaign.slug}`} className="shrink-0 rounded-full px-4 py-2 text-xs uppercase tracking-[0.16em] text-bone transition-colors hover:bg-white/10 hover:text-paper">
                {String(index + 1).padStart(2, "0")} · {campaign.title}
              </a>
            ))}
          </nav>
        ) : null}

        {/* Campañas separadas */}
        <section className="mt-14 space-y-20 sm:mt-20 sm:space-y-28">
          {campaigns.map((campaign, index) => {
            return (
              <article key={campaign.slug} id={campaign.slug} className="scroll-mt-44">
                <Reveal>
                  <header className="mb-7 grid gap-4 border-t border-white/10 pt-7 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,0.6fr)] lg:items-end">
                    <div className="flex items-start gap-4 sm:gap-6">
                      <p aria-hidden="true" className="shrink-0 font-serif text-[clamp(2.5rem,5vw,4rem)] italic leading-[0.9] text-gold/80">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <div>
                        <p className="eyebrow mb-3">{campaign.eyebrow ?? project.category}</p>
                        <h2 className="max-w-3xl text-[clamp(2rem,4.5vw,3.75rem)] font-semibold leading-[0.96] tracking-[-0.04em] text-paper">
                          {campaign.title}
                        </h2>
                      </div>
                    </div>
                    <div><p className="line-clamp-2 max-w-xl text-base leading-7 text-bone">{campaign.context}</p>{campaign.behanceUrl ? (<a href={campaign.behanceUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1 rounded-full bg-gold px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-black">Ver piezas reales en Behance <ArrowUpRight size={13} /></a>) : null}</div>
                  </header>
                </Reveal>

                {campaign.hero ? (
                  <Reveal>
                    <div className="mb-5">
                      <Piece piece={campaign.hero} large />
                    </div>
                  </Reveal>
                ) : null}

                {(campaign.groups?.length ? campaign.groups : [{ title: "Piezas", pieces: campaign.pieces }]).map((group) => {
                  const groupVisible = group.pieces.slice(0, 6);
                  const groupRest = group.pieces.slice(6);
                  if (!groupVisible.length) return null;
                  return (
                    <section key={group.title} className="mt-10 first:mt-0" aria-label={group.title}>
                      <div className="mb-4 flex items-baseline gap-3">
                        <h3 className="text-sm font-semibold uppercase tracking-[0.28em] text-gold">{group.title}</h3>
                        <span className="text-xs uppercase tracking-[0.18em] text-bone">{group.pieces.length} {group.pieces.length === 1 ? "pieza" : "piezas"}</span>
                        <span className="h-px flex-1 bg-white/10" />
                      </div>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                        {groupVisible.map((piece) => (
                          <Piece key={piece.src} piece={piece} />
                        ))}
                      </div>
                      {groupRest.length ? (
                        <details className="group mt-5">
                          <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-paper transition-colors hover:border-gold hover:text-gold [&::-webkit-details-marker]:hidden">
                            Ver más {group.title} ({groupRest.length})
                          </summary>
                          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                            {groupRest.map((piece) => (
                              <Piece key={piece.src} piece={piece} />
                            ))}
                          </div>
                        </details>
                      ) : null}
                    </section>
                  );
                })}

                {campaign.videos?.length ? (
                  <section className="mt-10" aria-label="Videos">
                    <div className="mb-4 flex items-baseline gap-3">
                      <h3 className="text-sm font-semibold uppercase tracking-[0.28em] text-gold">Videos</h3>
                      <span className="text-xs uppercase tracking-[0.18em] text-bone">{campaign.videos.length} {campaign.videos.length === 1 ? "video" : "videos"}</span>
                      <span className="h-px flex-1 bg-white/10" />
                    </div>
                    <div className="grid gap-5 lg:grid-cols-2">
                      {campaign.videos.map((video) => (
                        <ProjectVideoPlayer key={video.src} {...video} />
                      ))}
                    </div>
                  </section>
                ) : null}
              </article>
            );
          })}
        </section>

        <ProjectNavigation previous={previous} next={next} />
      </div>
    </article>
  );
}
