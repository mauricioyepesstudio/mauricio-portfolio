import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { ArrowUpRight } from "lucide-react";
import SystemBrief from "@/components/rge/SystemBrief";
import { getProjects } from "@/lib/projects";

const serviceAreas = [
  { title: "Marca", summary: "Logo e identidad que se recuerda.", slug: "getlost" },
  { title: "Contenido", summary: "Reels y campañas con un solo mensaje.", slug: "microbeau" },
  { title: "Web / SEO", summary: "Que te encuentren y te escriban.", slug: "resource-living" },
  { title: "Pauta", summary: "Meta y Google medidos en clientes.", slug: "evenflo" },
  { title: "Atención ES/EN", summary: "WhatsApp y seguimiento sin perder a nadie.", slug: "real-group-entertainment" },
] as const;

export default function RGEServices() {
  const projects = getProjects();
  const imageFor = (slug: string) => projects.find((p) => p.slug === slug)?.heroImage;
  return (
    <section id="services" className="border-t border-line py-16 md:py-24">
      <div className="container-px mx-auto max-w-content">
        <Reveal>
          <p className="eyebrow mb-4">Qué vendemos</p>
          <h2 className="max-w-3xl font-sans text-[clamp(2.2rem,6vw,3.6rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-paper">
            Todo el sistema. <span className="font-serif italic text-gold">Un solo equipo.</span>
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {serviceAreas.map((service, index) => {
            const image = imageFor(service.slug);
            return (
              <Reveal key={service.title} delay={index * 0.04}>
                <article className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d0d]">
                  {image ? (
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image src={image} alt="" fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                    </div>
                  ) : null}
                  <div className="p-5">
                    <p className="text-xs tracking-[0.2em] text-gold">{String(index + 1).padStart(2, "0")}</p>
                    <h3 className="mt-2 text-xl font-semibold text-paper">{service.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-bone">{service.summary}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
          <Reveal delay={0.2}>
            <article className="flex h-full flex-col justify-between rounded-3xl border border-gold/40 bg-gold/10 p-6">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-gold">Piloto · 30 días · $299</p>
                <h3 className="mt-3 text-2xl font-semibold text-paper">Atención que no duerme</h3>
                <p className="mt-2 text-sm leading-6 text-bone">WhatsApp ES/EN con seguimiento. Demo de 10 minutos.</p>
              </div>
              <a href="https://wa.me/17866041733?text=MARCA" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-paper px-6 py-3 text-sm font-medium text-black transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
                Escríbenos MARCA
              </a>
            </article>
          </Reveal>
        </div>
        <Reveal delay={0.12}>
          <SystemBrief />
        </Reveal>
        <Link href="/services" className="mt-10 inline-flex min-h-11 items-center gap-3 border-b border-gold py-3 text-paper hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
          Explore services & plans <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
