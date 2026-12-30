import { T } from "@/components/i18n/Lang";
import Link from "next/link";
import Reveal from "./Reveal";
import { ArrowUpRight } from "lucide-react";

export default function Experience() {
  return (
    <section className="py-14 md:py-20 border-t border-line" id="experience">
      <div className="container-px max-w-content mx-auto">
        <Reveal>
          <p className="eyebrow mb-4"><T k="Quién soy" /></p>
          <div className="md:flex md:items-end md:justify-between md:gap-12">
            <h2 className="font-sans font-semibold text-display-md text-paper max-w-2xl">
              <T k="Mauricio Yepes. 12+ years directing brands across two continents." />
            </h2>
            <Link
              href="/resume"
              className="mt-8 inline-flex min-h-11 shrink-0 items-center gap-3 border-b border-gold py-3 text-paper hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold md:mt-0"
            >
              <T k="Ver trayectoria y CV" /> <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <Link
              href="/building"
              className="mt-4 inline-flex min-h-11 shrink-0 items-center gap-3 py-3 text-bone hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold md:ml-8 md:mt-0"
            >
              <T k="Building / ventures" /> <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
