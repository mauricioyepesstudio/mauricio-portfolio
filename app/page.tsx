import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import RGEHero from "@/components/rge/Hero";
import Demos from "@/components/rge/Demos";
import SelectedClients from "@/components/SelectedClients";
import SystemBrief from "@/components/rge/SystemBrief";
import Experience from "@/components/Experience";

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
};

/**
 * Home vitrina (corrección Mauricio 2026-12-29): primero MOSTRAR lo que
 * vendemos — hero pantalla completa web animada + Google + WhatsApp que
 * agenda sola, piloto $299/30 días — luego demos animadas vivas, logos
 * de marcas, y el brief de 1 minuto como cierre, no como protagonista.
 */
export default function HomePage() {
  return (
    <div lang="es">
      <RGEHero />
      <Demos />
      <SelectedClients />
      <SystemBrief />
      <Experience />
    </div>
  );
}
