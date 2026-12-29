import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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

  return (
    <div lang="es" className="bg-white pt-24 text-[#101418]">
      <p className="bg-[#101418] px-5 py-3 text-center text-sm text-white">
        Página de demostración: el negocio, los precios y los horarios son de ejemplo.
      </p>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-2 lg:items-center lg:py-20">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.3em]">{demo.trade}</p>
          <h1 className="mt-4 text-[clamp(2.2rem,5vw,4rem)] font-black leading-[1] tracking-tight">
            {demo.headline}
          </h1>
          <p className="mt-5 text-lg font-semibold opacity-70">{demo.offer}</p>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-14 items-center justify-center rounded-full bg-[#25d366] px-8 text-base font-black text-[#07301a]"
          >
            {demo.cta}
          </a>
          <p className="mt-3 max-w-md text-sm opacity-70">
            En tu página este botón abre tu WhatsApp. En la demo te comunica con Real Group.
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={demo.img} alt={demo.alt} className="aspect-[4/3] w-full rounded-3xl object-cover" />
      </section>
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <h2 className="text-2xl font-black">Servicios</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {demo.services.map((s) => (
            <li key={s} className="border-t-4 border-[#101418] pt-4 text-lg font-bold">
              {s}
            </li>
          ))}
        </ul>
        <Link href="/#demos" className="mt-12 inline-flex min-h-11 items-center font-bold underline">
          ← Volver a las demos
        </Link>
      </section>
    </div>
  );
}
