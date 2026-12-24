import Link from "next/link";
import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";
import { getProjects } from "@/lib/projects";
import { FEATURED_CASE_STUDY_SLUGS } from "@/lib/projects/featured";

export default function SelectedWork() {
  const projects = getProjects();
  const featured = FEATURED_CASE_STUDY_SLUGS.map((slug) => projects.find((p) => p.slug === slug)).filter(
    (project): project is NonNullable<typeof project> => Boolean(project),
  );
  const additional = projects.filter((project) => !FEATURED_CASE_STUDY_SLUGS.includes(project.slug as (typeof FEATURED_CASE_STUDY_SLUGS)[number]));
  const gallery = [...featured, ...additional];
  return (
    <section id="work" className="relative overflow-hidden border-t border-line py-16 md:py-24">
      <div className="container-px relative z-10 mx-auto max-w-content">
        <Reveal>
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow mb-3">Qué hacemos</p>
              <h2 className="font-sans text-[clamp(2.2rem,6vw,3.6rem)] font-semibold leading-[0.95] tracking-[-0.03em] text-paper">
                Trabajo real. <span className="font-serif italic text-gold">Toca y mira.</span>
              </h2>
            </div>
            <Link href="/portfolio" className="inline-flex min-h-11 items-center rounded-full border border-line px-6 py-3 text-sm text-paper transition hover:bg-paper hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
              View Full Portfolio
            </Link>
          </div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 3) * 0.05}>
              <ProjectCard project={project} compact />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
