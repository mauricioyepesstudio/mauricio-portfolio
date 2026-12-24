import Link from "next/link";
import Reveal from "@/components/Reveal";
import { ArrowUpRight } from "lucide-react";
import SystemBrief from "@/components/rge/SystemBrief";
const serviceAreas = [
  { title: "Branding", summary: "Identity, positioning and a brand system your business can actually use." },
  { title: "Content", summary: "Social content, reels and campaigns with one clear message." },
  { title: "Websites", summary: "Websites and landing pages with a clear next step for your client." },
  { title: "Ads", summary: "Meta and Google campaigns measured by messages, calls and clients." },
  { title: "Customer Care & Follow-Up", summary: "WhatsApp attention and follow-up in English and Spanish, so no client is left waiting." },
] as const;

export default function RGEServices() {
  return (
    <section id="services" className="py-28 md:py-40 border-t border-line">
      <div className="container-px max-w-content mx-auto">
        <Reveal>
          <p className="eyebrow mb-5">Qué vendemos · Services</p>
          <h2 className="font-sans text-[clamp(2.4rem,7vw,4rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-paper max-w-3xl">
            Branding, content, web, ads<br />and follow-up. One team.
          </h2>
          <p className="mt-6 max-w-2xl text-bone text-lg leading-8">
            Real Group Entertainment is a 360 marketing agency in Miami. Everything connected so your business looks professional and sells.
          </p>
        </Reveal>
        <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {serviceAreas.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.04}>
              <div className="h-full border-t border-line pt-6">
                <p className="text-xs tracking-[0.2em] text-gold">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 text-xl font-semibold text-paper">{service.title}</h3>
                <p className="mt-4 text-base leading-7 text-bone">{service.summary}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <div className="mt-16 border-t border-line pt-10 md:flex md:items-end md:justify-between md:gap-12">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.2em] text-gold">Piloto · 30 días · $299</p>
              <h3 className="mt-4 text-2xl font-semibold text-paper">Atención que no duerme</h3>
              <p className="mt-4 text-base leading-7 text-bone">
                Atención por WhatsApp en español e inglés, con seguimiento, para que ningún
                cliente se quede esperando. Empieza con una demo de 10 minutos.
              </p>
            </div>
            <a
              href="https://wa.me/17866041733?text=MARCA"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex shrink-0 items-center justify-center rounded-full bg-paper px-8 py-4 text-sm font-medium text-black transition hover:scale-105 md:mt-0"
            >
              Escríbenos MARCA — WhatsApp
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.12}>
          <SystemBrief />
        </Reveal>
        <Link href="/services" className="mt-14 inline-flex min-h-11 items-center gap-3 border-b border-gold py-3 text-paper hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
          Explore services & plans <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
