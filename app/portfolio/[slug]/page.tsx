import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import CaseShowcase, { type ShowcaseCampaign, type ShowcaseGroup, type ShowcasePiece } from "@/components/case-study/CaseShowcase";
import { getProject, getProjects } from "@/lib/projects";
import { evenfloCaseStudy } from "@/lib/case-studies/evenflo";
import { RESOURCE_LIVING_SLUG, resourceLivingCaseStudy } from "@/lib/case-studies/resource-living";
import { microbeauCaseStudy } from "@/lib/case-studies/microbeau";
import { getlostCaseStudy } from "@/lib/case-studies/getlost";
import type { CaseStudyData } from "@/lib/case-studies/case-study-data";
import type { CampaignChapterData } from "@/lib/case-studies/types";
import { clientLogos } from "@/lib/client-logos";
import { behanceGalleries } from "@/lib/behance-gallery";
import type { Brand } from "@/lib/projects/types";

const CURATED: Record<string, CaseStudyData> = {
  microbeau: microbeauCaseStudy,
  getlost: getlostCaseStudy,
  evenflo: evenfloCaseStudy as unknown as CaseStudyData,
};

const GROUP_ORDER = ["Hero", "Logo / Identidad", "Empaques", "Sell Sheet", "Website", "Stories", "Posts", "Newsletters", "Print / Editorial", "Publicidad", "Producto", "Eventos", "Piezas"];
function groupPieces(pieces: ShowcasePiece[]): ShowcaseGroup[] {
  const map = new Map<string, ShowcasePiece[]>();
  for (const piece of pieces) {
    const title = piece.label ?? "Piezas";
    map.set(title, [...(map.get(title) ?? []), piece]);
  }
  return [...map.entries()]
    .map(([title, group]) => ({ title, pieces: group }))
    .sort((a, b) => (GROUP_ORDER.indexOf(a.title) === -1 ? 99 : GROUP_ORDER.indexOf(a.title)) - (GROUP_ORDER.indexOf(b.title) === -1 ? 99 : GROUP_ORDER.indexOf(b.title)));
}
function chapterPieces(chapter: CampaignChapterData): ShowcasePiece[] {
  const pieces: ShowcasePiece[] = [];
  const add = (asset?: { src: string; alt: string }, label?: string) => {
    if (asset && !pieces.some((piece) => piece.src === asset.src)) pieces.push({ ...asset, label });
  };
  add(chapter.logo, "Logo / Identidad");
  add(chapter.packaging, "Empaques");
  chapter.banners?.forEach((asset) => add(asset, /sell/i.test(asset.src + asset.alt) ? "Sell Sheet" : "Website"));
  chapter.posts?.forEach((asset) => add(asset, "Posts"));
  chapter.stories?.forEach((asset) => add(asset, "Stories"));
  if (chapter.newsletter) add(chapter.newsletter, "Newsletters");
  chapter.extraNewsletters?.forEach((asset) => add(asset, "Newsletters"));
  chapter.website?.forEach((asset) => add(asset, "Website"));
  chapter.gallery?.forEach((section) => section.assets.forEach((asset) => add(asset, section.title)));
  return pieces;
}

function curatedCampaigns(data: CaseStudyData): ShowcaseCampaign[] {
  const campaigns: ShowcaseCampaign[] = data.campaigns.map((chapter) => ({
    slug: chapter.slug,
    eyebrow: chapter.eyebrow,
    title: chapter.title,
    context: chapter.intro,
    hero: chapter.hideHero ? undefined : chapter.hero,
    pieces: chapterPieces(chapter),
    groups: groupPieces(chapterPieces(chapter)),
    videos: chapter.videos,
  }));
  const extra: ShowcasePiece[] = [
    ...(data.brandPackaging ?? []).map((item) => ({ ...item.asset, label: item.kind })),
    ...(data.social ?? []).map((item) => ({ src: item.src, alt: item.alt, label: item.campaign })),
  ].filter((piece, index, all) => all.findIndex((other) => other.src === piece.src) === index);
  const used = new Set(campaigns.flatMap((campaign) => [campaign.hero?.src, ...campaign.pieces.map((piece) => piece.src)]));
  const fresh = extra.filter((piece) => !used.has(piece.src));
  if (fresh.length) {
    campaigns.push({
      slug: "identity-social",
      eyebrow: "Identity · Social",
      title: "Identity & Social",
      context: "Logo, packaging and social pieces that carry the same identity across every channel.",
      pieces: fresh,
      groups: groupPieces(fresh),
      videos: data.motion?.map((video) => ({ ...video })),
    });
  }
  return campaigns;
}

function folderCampaigns(project: Brand): ShowcaseCampaign[] {
  const campaigns: ShowcaseCampaign[] = project.campaigns.map((campaign) => ({
    slug: campaign.slug,
    eyebrow: campaign.eyebrow,
    title: campaign.title,
    context: campaign.context ?? `Creative system for ${campaign.title}: hero, social, web and print pieces built as one campaign.`,
    hero: campaign.hero ? { src: campaign.hero.src, alt: `${campaign.title} hero — ${project.title}`, label: "Hero" } : undefined,
    pieces: campaign.sections.flatMap((section) =>
      section.assets.filter((asset) => asset.kind !== "video").map((asset) => ({ src: asset.src, alt: `${asset.name} — ${project.title}`, label: section.title }))
    ),
    groups: campaign.sections
      .map((section) => ({ title: section.title, pieces: section.assets.filter((asset) => asset.kind !== "video").map((asset) => ({ src: asset.src, alt: `${asset.name} — ${project.title}`, label: section.title })) }))
      .filter((group) => group.pieces.length),
    videos: campaign.sections.flatMap((section) => section.assets).filter((asset) => asset.kind === "video").map((asset) => ({ src: asset.src, poster: asset.poster, caption: asset.name })),
  }));
  const supporting = (project.supportingWork ?? []).flatMap((section) =>
    section.assets.filter((asset) => asset.kind !== "video").map((asset) => ({ src: asset.src, alt: `${asset.name} — ${project.title}`, label: section.title }))
  );
  if (supporting.length) {
    campaigns.push({ slug: "selected-work", eyebrow: "Selected Work", title: "Selected Work", context: "Supporting identity, social and print pieces from the same brand system.", pieces: supporting, groups: groupPieces(supporting) });
  }
  if (!campaigns.length && !project.behanceUrl) {
    const logo = clientLogos.find((entry) => entry.caseStudySlug === project.slug)?.logo;
    if (logo) {
      const piece = { src: logo, alt: `${project.title} logo`, label: "Logo / Identidad" };
      campaigns.push({ slug: "identidad", eyebrow: "Identidad", title: "Identidad de marca", context: "Logo real de la marca dentro del sistema de clientes de Real Group. Las piezas de campaña se agregan aquí por tipo: empaques, sell sheet, website, videos, stories, posts y newsletters.", pieces: [piece], groups: [{ title: "Logo / Identidad", pieces: [piece] }] });
    }
  }
  // Proyectos Behance: piezas reales DENTRO del sitio, sin botón externo.
  const gallery = behanceGalleries[project.slug];
  if (gallery) {
    // Hero protagonista primero; el resto en grid curado, sin duplicar el hero.
    const [galleryHero, ...galleryRest] = gallery.pieces;
    campaigns.unshift({
      slug: "galeria",
      eyebrow: "Galería del proyecto",
      title: gallery.title,
      context: gallery.context,
      hero: galleryHero,
      pieces: galleryRest,
      groups: groupPieces(galleryRest),
    });
  } else if (!campaigns.length && project.behanceUrl) {
    campaigns.push({
      slug: "proyecto",
      eyebrow: "Proyecto",
      title: project.title,
      context: project.excerpt,
      pieces: [],
      groups: [],
    });
  }
  return campaigns;
}

function resourceLivingCampaigns(): ShowcaseCampaign[] {
  return resourceLivingCaseStudy.chapters.map((chapter) => ({
    slug: chapter.slug,
    eyebrow: chapter.eyebrow,
    title: chapter.title,
    context: chapter.intro,
    hero: chapter.hero,
    pieces: [
      ...(chapter.spotlight ? [{ ...chapter.spotlight, label: chapter.spotlight.label }] : []),
      ...(chapter.featureVisual ? [{ src: chapter.featureVisual.src, alt: chapter.featureVisual.alt, label: chapter.featureVisual.label }] : []),
      ...(chapter.social ?? []).map((asset) => ({ ...asset, label: "Social" })),
      ...(chapter.newsletter ? [{ src: chapter.newsletter.src, alt: chapter.newsletter.alt, label: "Newsletter" }] : []),
    ],
    groups: groupPieces([
      ...(chapter.spotlight ? [{ ...chapter.spotlight, label: chapter.spotlight.label }] : []),
      ...(chapter.featureVisual ? [{ src: chapter.featureVisual.src, alt: chapter.featureVisual.alt, label: chapter.featureVisual.label }] : []),
      ...(chapter.social ?? []).map((asset) => ({ ...asset, label: /stor/i.test(asset.src + asset.alt) ? "Stories" : "Posts" })),
      ...(chapter.newsletter ? [{ src: chapter.newsletter.src, alt: chapter.newsletter.alt, label: "Newsletters" }] : []),
    ]),
    videos: chapter.videos,
  }));
}

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const heroImage = slug === RESOURCE_LIVING_SLUG ? resourceLivingCaseStudy.heroImage : (CURATED[slug]?.heroImage ?? project.heroImage);
  return pageMetadata({
    title: `${project.title} — Case Study`,
    description: project.excerpt,
    path: `/portfolio/${slug}`,
    image: heroImage ? { url: heroImage, alt: project.title } : undefined,
  });
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const projects = getProjects();
  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const previous = currentIndex > 0 ? projects[currentIndex - 1] : undefined;
  const next = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : undefined;
  const curated = CURATED[project.slug];
  const campaigns = project.slug === RESOURCE_LIVING_SLUG ? resourceLivingCampaigns() : curated ? curatedCampaigns(curated) : folderCampaigns(project);
  return (
    <CaseShowcase
      project={project}
      heroImage={project.slug === RESOURCE_LIVING_SLUG ? resourceLivingCaseStudy.heroImage : curated?.heroImage ?? behanceGalleries[project.slug]?.pieces[0]?.src}
      campaigns={campaigns}
      previous={previous ? { slug: previous.slug, title: previous.title } : undefined}
      next={next ? { slug: next.slug, title: next.title } : undefined}
    />
  );
}
