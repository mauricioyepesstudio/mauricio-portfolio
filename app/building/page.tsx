import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getStudioCreative } from "@/lib/studio-creative";
import { ArrowUpRight, CheckCircle2, Circle, Clock3 } from "lucide-react";
import { studioSystems } from "@/lib/studio-systems";
import { studioProjects } from "@/lib/studio-projects";
import { pageMetadata } from "@/lib/seo";
import { getStudioUpdates } from "@/lib/studio-updates";
import { platformTours } from "@/lib/platform-tours";
import { getBrandBook } from "@/lib/studio-brandbooks";
import BrandBook, { PieceGrid } from "@/components/BrandBook";

const formatUpdateDate = (date: string) => new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export const metadata: Metadata = pageMetadata({
  title: "Building",
  description: "Explore EVOLUSA, BELONG, Personal CFO and the evolving studio project roadmap.",
  path: "/building",
});

const states = {
  completed: { label: "Completed", Icon: CheckCircle2 },
  in_progress: { label: "In development", Icon: Clock3 },
  planned: { label: "Planned", Icon: Circle },
} as const;

export default function BuildingPage() {
  return (
    <div className="pb-24 pt-28 sm:pt-36 md:pb-32 md:pt-40">
      <div className="container-px mx-auto max-w-content">
        <p className="eyebrow mb-5">Building</p>
        <h1 className="max-w-5xl text-[clamp(2.8rem,8vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-paper">
          From first idea
          <span className="mt-2 block font-sans font-normal not-italic leading-[1.12] tracking-normal text-gold">to what ships next.</span>
        </h1>
        <p className="mt-7 max-w-2xl text-base leading-7 text-bone">
          Products, brands and projects taking shape in the studio.
        </p>
        <Link href="/real-group-entertainment" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm text-gold underline underline-offset-4">Explore Real Group Entertainment <ArrowUpRight size={15} /></Link>
        <div className="mt-10 grid items-start gap-5 md:grid-cols-2">
          {studioProjects.map((project) => {
            const creative = getStudioCreative(project.slug);
            const system = studioSystems[project.slug];
            const updates = getStudioUpdates(project.slug).slice(0, 3);
            const book = getBrandBook(project.slug);
            return (
            <article key={project.slug} id={project.slug} className="scroll-mt-32 rounded-3xl border border-line bg-white/[0.025] p-6 sm:p-8">
              {book?.coverPieces ? <div className="mb-6"><PieceGrid pieces={book.coverPieces} sizes="(max-width: 768px) 30vw, 15vw" /></div> : creative && <Image src={creative.cover} alt={`${project.name} — creative development`} width={1200} height={675} sizes="(max-width: 768px) 92vw, 46vw" className="mb-6 h-auto w-full rounded-xl" />}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h2 className="text-2xl font-semibold tracking-tight text-paper">{project.name}</h2>
                <span className="rounded-full border border-white/15 px-3 py-1 text-[11px] uppercase tracking-[0.12em] text-bone">{project.stage}</span>
              </div>
              <p className="mt-3 text-lg text-paper">{project.tagline}</p>
              <p className="mt-2 text-sm leading-6 text-bone">{project.summary}</p>
              {updates.length > 0 && <section aria-label={`${project.name} latest updates`} className="mt-5 rounded-xl border border-gold/30 bg-gold/[0.04] p-4">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-gold">Latest updates</h3>
                <ul className="mt-3 space-y-3">{updates.map(u => <li key={u.date + u.text}><time dateTime={u.date} className="text-xs text-bone">{formatUpdateDate(u.date)}</time><p className="mt-0.5 text-sm leading-6 text-paper">{u.text}</p></li>)}</ul>
              </section>}
              {creative && <>
                <h3 className="mt-6 text-xs font-semibold uppercase tracking-widest text-gold">Strategy</h3>
                <p className="mt-2 text-sm leading-6 text-bone">{creative.strategy}</p>
                {book && <BrandBook name={project.name} book={book} />}
                {book?.pieces ? <section aria-label={`${project.name} graphic pieces`} className="mt-6 border-t border-line pt-4">
                  <h3 className="text-sm font-medium text-paper">{book.pieces.title} · {book.pieces.items.length} pieces</h3>
                  <div className="mt-4"><PieceGrid pieces={book.pieces.items} /></div>
                </section> : creative.images.length > 0 && <section aria-label={`${project.name} graphic development`} className="mt-5 border-t border-line pt-4">
                  <h3 className="text-sm font-medium text-paper">Graphic development · {creative.images.length} pieces</h3>
                  <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">{creative.images.map((src, index) => <a key={src} href={src} target="_blank" rel="noopener noreferrer" className="relative block aspect-square overflow-hidden rounded-lg border border-line bg-black/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold" aria-label={`Open ${project.name} graphic ${index + 1}`}><Image src={src} alt={`${project.name} — graphic development ${index + 1}`} fill sizes="(max-width: 768px) 28vw, 15vw" className="object-contain p-1" /></a>)}</div>
                </section>}
              </>}
              {system && <section aria-label={`${project.name} development`} className="mt-6 border-t border-line pt-4">
                {!creative && <div className="mb-5 rounded-xl border border-line bg-black/20 p-4">
                  <p className="mb-3 text-xs uppercase tracking-widest text-gold">Architecture map · in development</p>
                  <ol className="grid grid-cols-3 gap-2">{system.flow.map(step => <li key={step} className="rounded-lg border border-white/15 p-3 text-center text-xs text-paper">{step}</li>)}</ol>
                </div>}
                <dl className="space-y-4">{([['Architecture',system.architecture],['Engineering',system.engineering],['Creativity',system.creativity],['Automation',system.automation]] as const).map(([label,value]) => <div key={label}><dt className="text-xs font-semibold uppercase tracking-widest text-gold">{label}</dt><dd className="mt-1 text-sm leading-6 text-bone">{value}</dd></div>)}</dl>
              </section>}
              {project.milestones.length > 0 && <details className="mt-6 border-t border-line pt-4">
                <summary className="min-h-11 cursor-pointer text-sm font-medium text-paper">Project milestones</summary>
              <ol className="mt-4 space-y-5 border-l border-white/15 pl-5">
                {project.milestones.map((m) => {
                  const { Icon, label } = states[m.state];
                  return (
                    <li key={m.title}>
                      <div className="flex items-center gap-2 text-xs text-bone"><Icon size={15} aria-hidden="true" />{label}</div>
                      <h3 className="mt-1 text-sm font-semibold text-paper">{m.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-bone">{m.detail}</p>
                    </li>
                  );
                })}
              </ol>
              </details>}
              <div className="mt-8 flex flex-wrap gap-3">
                {platformTours[project.slug] && <Link href={`/building/${project.slug}`} className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-black">See inside the platform <ArrowUpRight size={15}/></Link>}
                {project.portfolioHref && <Link href={project.portfolioHref} className="inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-sm text-black">Explore case study <ArrowUpRight size={15}/></Link>}
                {project.href && <a href={project.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm text-paper hover:border-paper">Open public product <ArrowUpRight size={15}/></a>}
              </div>
            </article>
          );})}
        </div>
      </div>
    </div>
  );
}
