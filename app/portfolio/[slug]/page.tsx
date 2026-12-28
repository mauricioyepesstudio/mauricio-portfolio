import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import CaseShowcase, { type ShowcaseCampaign, type ShowcasePiece } from "@/components/case-study/CaseShowcase";
import { getProject, getProjects } from "@/lib/projects";
import { evenfloCaseStudy } from "@/lib/case-studies/evenflo";
import { RESOURCE_LIVING_SLUG, resourceLivingCaseStudy } from "@/lib/case-studies/resource-living";
import { microbeauCaseStudy } from "@/lib/case-studies/microbeau";
import { getlostCaseStudy } from "@/lib/case-studies/getlost";
import type { CaseStudyData } from "@/lib/case-studies/case-study-data";
import type { CampaignChapterData } from "@/lib/case-studies/types";
import type { Brand } from "@/lib/projects/types";

const CURATED: Record<string, CaseStudyData> = {
  microbeau: microbeauCaseStudy,
  getlost: getlostCaseStudy,
  evenflo: evenfloCaseStudy as unknown as CaseStudyData,
};

function chapterPieces(chapter: CampaignChapterData): ShowcasePiece[] {
  const pieces: ShowcasePiece[] = [];
  const add = (asset?: { src: string; alt: string }, label?: string) => {
    if (asset && !pieces.some((piece) => piece.src === asset.src)) pieces.push({ ...asset, label });
  };
  add(chapter.logo, "Logo");
  add(chapter.packaging, "Packaging");
  chapter.banners?.forEach((asset) => add(asset, "Web / Banner"));
  chapter.posts?.forEach((asset) => add(asset, "Social"));
  chapter.stories?.forEach((asset) => add(asset, "Story"));
  if (chapter.newsletter) add(chapter.newsletter, "Newsletter");
  chapter.extraNewsletters?.forEach((asset) => add(asset, "Newsletter"));
  chapter.website?.forEach((asset) => add(asset, asset.label));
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
    videos: campaign.sections.flatMap((section) => section.assets).filter((asset) => asset.kind === "video").map((asset) => ({ src: asset.src, poster: asset.poster, caption: asset.name })),
  }));
  const supporting = (project.supportingWork ?? []).flatMap((section) =>
    section.assets.filter((asset) => asset.kind !== "video").map((asset) => ({ src: asset.src, alt: `${asset.name} — ${project.title}`, label: section.title }))
  );
  if (supporting.length) {
    campaigns.push({ slug: "selected-work", eyebrow: "Selected Work", title: "Selected Work", context: "Supporting identity, social and print pieces from the same brand system.", pieces: supporting });
  }
  if (!campaigns.length && project.behanceUrl) {
    campaigns.push({ slug: "behance", eyebrow: "Behance", title: "Campaign Pieces", context: "Hero, social, newsletter and campaign pieces published on Behance.", pieces: [] });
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
      heroImage={project.slug === RESOURCE_LIVING_SLUG ? resourceLivingCaseStudy.heroImage : curated?.heroImage}
      campaigns={campaigns}
      previous={previous ? { slug: previous.slug, title: previous.title } : undefined}
      next={next ? { slug: next.slug, title: next.title } : undefined}
    />
  );
}
