import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DemoLanding from "@/components/rge/DemoLanding";
import { demos } from "@/lib/demos";

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => demos.find((d) => d.slug === slug);

export const dynamicParams = false;

export function generateStaticParams() {
  return demos.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const demo = find((await params).slug);
  return {
    title: demo ? `Demo: ${demo.trade}` : "Demo",
    robots: { index: false, follow: true },
  };
}

export default async function DemoPage({ params }: Props) {
  const demo = find((await params).slug);
  if (!demo) notFound();

  const whatsapp = `https://wa.me/17866041733?text=${encodeURIComponent(
    `Hola, vi la demo de ${demo.trade} y quiero una página así para mi negocio.`,
  )}`;

  return <DemoLanding slug={demo.slug} demo={demo} whatsapp={whatsapp} />;
}
