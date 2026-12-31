"use client";

import { T, useTr } from "@/components/i18n/Lang";
import Link from "next/link";
import { Linkedin, Mail, ExternalLink } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const tr = useTr();

  return (
    <footer className="overflow-x-clip border-t border-line">
      <div className="container-px max-w-content mx-auto py-16">
        <div className="grid min-w-0 gap-12 md:grid-cols-3 md:gap-8">
          <div className="min-w-0">
            {/* Nav already carries the name persistently on mobile, so it's hidden
                here to avoid the footer reading as a repeat of the identity. */}
            <p className="hidden sm:block font-sans text-sm font-semibold uppercase tracking-[0.24em] text-paper">
              Mauricio Yepes
            </p>
            <p className="text-bone text-sm mt-3 max-w-xs">
              <T k="Creative direction, marketing strategy and multidisciplinary design — from magazine publishing to international product launches." />
            </p>
          </div>

          <div className="min-w-0">
            <p className="eyebrow mb-4"><T k="Navigate" /></p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/portfolio" className="text-bone hover:text-paper transition-colors">
                  <T k="Portfolio" />
                </Link>
              </li>
              <li><Link href="/kits" className="text-bone hover:text-paper transition-colors"><T k="Kits de plantillas" /></Link></li>
              <li><Link href="/services" className="text-bone hover:text-paper transition-colors"><T k="Services & Plans" /></Link></li>
              {/* Oferta de entrada vigente: piloto de WhatsApp (misma del inicio). */}
              <li>
                <a
                  href={`https://wa.me/17866041733?text=${encodeURIComponent(tr("Hola, quiero el piloto de WhatsApp de $299 por 30 días."))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-bone hover:text-paper transition-colors"
                >
                  <T k="Piloto WhatsApp · $299 / 30 días" />
                </a>
              </li>
              <li>
                <Link href="/about" className="text-bone hover:text-paper transition-colors">
                  <T k="About" />
                </Link>
              </li>
              <li>
                <Link href="/resume" className="text-bone hover:text-paper transition-colors">
                  <T k="Resume" />
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-bone hover:text-paper transition-colors">
                  <T k="Contact" />
                </Link>
              </li>
            </ul>
          </div>

          <div className="min-w-0">
            <p className="eyebrow mb-4"><T k="Connect" /></p>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="mailto:mauricio@realgroupentertainment.com"
                  className="flex items-start gap-2 text-bone hover:text-paper transition-colors"
                >
                  <Mail size={16} className="mt-0.5 shrink-0" />
                  <span className="min-w-0 break-all">mauricio@realgroupentertainment.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/mauricio-yepes-lotero/?locale=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-bone hover:text-paper transition-colors"
                >
                  <Linkedin size={16} /> LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://www.behance.net/mauricioyepes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-bone hover:text-paper transition-colors"
                >
                  <ExternalLink size={16} /> Behance
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex min-w-0 flex-col gap-4 border-t border-line pt-8 text-xs text-bone md:flex-row md:justify-between">
          <p className="min-w-0">© {year} Mauricio Yepes. <T k="All rights reserved." /></p>
          <p className="min-w-0 shrink-0"><T k="Miami, FL · Available for select engagements" /></p>
        </div>
      </div>
    </footer>
  );
}
