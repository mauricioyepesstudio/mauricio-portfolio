import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import RGEHero from "@/components/rge/Hero";
import SelectedClients from "@/components/SelectedClients";
import SystemBrief from "@/components/rge/SystemBrief";
import Experience from "@/components/Experience";

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
};

/**
 * Home (corrección de Mauricio 2026-12-28): sin sección "Qué vendemos".
 * Hero → logos de marcas enlazados a cada caso → brief protagonista,
 * dinámico y claro → quién soy. Los servicios se escogen dentro del brief.
 */
export default function HomePage() {
  return (
    <>
      <RGEHero />
      <SelectedClients />
      <SystemBrief />
      <Experience />
    </>
  );
}
