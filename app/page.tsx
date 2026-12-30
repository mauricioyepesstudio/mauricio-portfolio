import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import RGEHero from "@/components/rge/Hero";
import Solutions from "@/components/rge/Solutions";
import SelectedClients from "@/components/SelectedClients";
import SystemBrief from "@/components/rge/SystemBrief";
import Experience from "@/components/Experience";

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
};

/**
 * Home vitrina (corrección Mauricio 2026-12-29): primero MOSTRAR lo que
 * vendemos — hero pantalla completa web animada + Google + WhatsApp que
 * agenda sola, piloto $299/30 días — luego los sistemas que construimos, logos
 * de marcas, y el brief de 1 minuto como cierre, no como protagonista.
 */
export default function HomePage() {
  return (
    <div lang="es">
      <RGEHero />
      <Solutions />
      <SelectedClients />
      <SystemBrief />
      <Experience />
    </div>
  );
}
