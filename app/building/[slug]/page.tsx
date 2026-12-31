import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import Reveal from "@/components/Reveal";
import { T } from "@/components/i18n/Lang";
import { platformTours } from "@/lib/platform-tours";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(platformTours).map((slug) => ({ slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tour = platformTours[slug];
  if (!tour) return {};
  return pageMetadata({ title: `${tour.name} por dentro`, description: tour.intro, path: `/building/${slug}` });
}

export default async function TourPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = platformTours[slug];
  if (!tour) notFound();
  return (
    <div className="pb-24 pt-28 sm:pt-36 md:pb-32">
      <div className="container-px mx-auto max-w-content">
        <p className="eyebrow mb-5"><T k="Por dentro" /></p>
        <h1 className="text-[clamp(3rem,10vw,7rem)] font-black leading-[0.95] tracking-tight text-paper">{tour.name}</h1>
        <p className="mt-4 text-2xl text-gold"><T k={tour.tagline} /></p>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-bone"><T k={tour.intro} /></p>

        <ol className="mt-16 space-y-20 md:space-y-32">
          {tour.stops.map((s, i) => (
            <li key={s.title}>
              <Reveal>
                <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between md:gap-10">
                  <h2 className="text-3xl font-black text-paper sm:text-5xl">
                    <span className="mr-4 font-serif text-xl font-normal text-bone">{i + 1}</span>
                    <T k={s.title} />
                  </h2>
                  <p className="max-w-md text-base leading-7 text-bone"><T k={s.text} /></p>
                </div>
                <a href={s.image} target="_blank" rel="noopener noreferrer" className="mt-6 block overflow-hidden rounded-2xl border border-line shadow-2xl">
                  <Image src={s.image} alt={s.alt} width={s.width} height={s.height} sizes="(max-width: 1280px) 94vw, 1200px" className="h-auto w-full" />
                </a>
                <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
                  {s.can.map((c) => (
                    <li key={c} className="flex items-center gap-2 text-sm font-semibold text-paper">
                      <Check size={16} className="text-gold" aria-hidden />
                      <T k={c} />
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-20 flex flex-wrap gap-3">
          <a href={tour.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gold px-7 font-bold text-black">
            <T k={tour.urlLabel} /> <ArrowUpRight size={16} />
          </a>
          <Link href="/building" className="inline-flex min-h-12 items-center rounded-full border border-line px-7 text-paper">
            <T k="Volver a Building" />
          </Link>
        </div>
      </div>
    </div>
  );
}
