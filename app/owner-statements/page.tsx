import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { ArrowUpRight } from "lucide-react";

const pageTitle = "Owner Statements";
const pageDescription =
  "A bilingual owner-statement portal for small South Florida property managers. A prototype that reads the Excel and PDF files managers already use, holds differences in review, and publishes approved numbers owners read in English or Spanish. Live demo uses sample data only.";

export const metadata: Metadata = pageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/owner-statements",
  ogTitle: "Owner Statements — Real Group Entertainment",
});

const demoUrl = "https://homelab-lenovo.taild270b9.ts.net:10000/";

const steps = [
  {
    title: "Upload the files you already use",
    body: "The manager uploads the current exports: an Excel file and a PDF of statements. No migration, no new ledger.",
  },
  {
    title: "Every line matched to its unit",
    body: "The system matches each movement to its unit, keeps provenance (file, page, row), and flags differences: totals that do not reconcile, unmatched units, duplicates, and ambiguous items.",
  },
  {
    title: "Nothing unresolved is published as if it reconciled",
    body: "Differences stay in review. A close with open differences cannot go out as if it balanced.",
  },
  {
    title: "A reviewer approves the close",
    body: "Approval is recorded: who approved, when, and with what totals. The record stays with the published version.",
  },
  {
    title: "Owners see only their own units",
    body: "Each owner sees only their units, downloads their PDF and annual documents, in English or Spanish.",
  },
  {
    title: "Corrections create new versions",
    body: "Published numbers are never edited silently. Any correction generates a new version, with visible history.",
  },
];

const worksToday = [
  "Password login, sessions, and lockout after failed attempts",
  "Excel/PDF import with provenance; duplicates and ambiguous items blocked",
  "Review, approval, and immutable publishing with an audit record",
  "Owner portal with per-unit and per-company isolation, tested",
  "PDFs generated from the approved numbers, plus an annual summary",
  "English/Spanish experience, plus client data export and deletion",
];

const notYetBuilt = [
  "Production deployment with tested backups and restore",
  "Monitoring and alerting",
  "Real password-recovery email and owner notifications",
  "Billing, support SLA, and an operations runbook",
  "OCR for scanned PDFs (explicitly not promised)",
];

const differences = [
  {
    title: "No migration",
    body: "It works on the Excel and PDF files managers already produce. Large platforms require migration, new logins for every owner, retraining, and monthly minimums sized for bigger portfolios.",
  },
  {
    title: "A reviewed close",
    body: "Differences are held in review, approval is recorded, and published versions are immutable — instead of documents generated straight from a ledger with the review left to the manager.",
  },
  {
    title: "Real bilingual experience",
    body: "Portal and statements in English and Spanish from day one, demonstrable with the prospect's own files — not a setting nobody configured.",
  },
  {
    title: "A small-firm niche",
    body: "Built for rental managers with 20–200 units and condo/HOA associations with 25–100 units in Florida — the firms monthly minimums punish.",
  },
];

export default function OwnerStatementsPage() {
  return (
    <div className="pb-24 pt-28 sm:pt-36 md:pb-32 md:pt-40">
      <div className="container-px mx-auto max-w-content">
        <Reveal>
          <p className="eyebrow mb-6">Owner Statements — Prototype in pilot stage</p>

          <h1 className="font-sans text-[clamp(2.7rem,10vw,4.75rem)] font-semibold leading-[0.94] tracking-[-0.04em] text-paper max-w-4xl">
            Owner statements, without changing systems
            <span className="font-serif italic text-gold">.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-bone sm:mt-8 sm:text-xl sm:leading-9">
            A bilingual (English/Spanish) owner-statement portal for small
            property-management firms in South Florida. It sits on top of the
            workflow managers already use: the monthly close takes the files
            they have, matches every line, and publishes approved numbers
            owners can actually read.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-paper px-8 py-4 text-sm font-medium text-black transition hover:scale-105"
            >
              View the live demo — sample data <ArrowUpRight size={16} />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-line px-8 py-4 text-sm font-medium text-paper transition hover:border-paper"
            >
              Request a private demo
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-12 rounded-2xl border border-line bg-white/[0.03] p-8 sm:p-10">
            <p className="text-2xl font-semibold text-paper sm:text-3xl">
              About the demo data
            </p>
            <p className="mt-3 leading-7 text-bone">
              Every figure, company name, unit, and owner name in the live
              demo is synthetic, invented for demonstration. No real client
              data is used, and no client or prospect is named anywhere on
              this page or in the demo.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-20 border-t border-line pt-10">
            <p className="mb-8 text-xs uppercase tracking-[0.35em] text-bone">
              How it works
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {steps.map((s, i) => (
                <div
                  key={s.title}
                  className="rounded-xl border border-line px-5 py-4"
                >
                  <p className="text-sm font-semibold text-paper">
                    {String(i + 1).padStart(2, "0")} — {s.title}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-bone">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-20 grid gap-4 border-t border-line pt-10 sm:grid-cols-2">
            <div className="rounded-2xl border border-line p-8">
              <p className="text-xl font-semibold text-paper">
                Working in the demo today
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-bone">
                {worksToday.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-line p-8">
              <p className="text-xl font-semibold text-paper">Not built yet</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-bone">
                {notYetBuilt.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.13}>
          <div className="mt-20 border-t border-line pt-10">
            <p className="mb-8 text-xs uppercase tracking-[0.35em] text-bone">
              Why it is different
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {differences.map((d) => (
                <div
                  key={d.title}
                  className="rounded-xl border border-line px-5 py-4"
                >
                  <p className="text-paper font-semibold">{d.title}</p>
                  <p className="mt-2 text-sm leading-6 text-bone">{d.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm leading-6 text-bone">
              Honest limits: the product covers the financial and document
              side — statements and documents per owner. It does not cover
              electronic voting, meeting minutes or videos, violations, or
              architectural requests, and it is not presented as full
              compliance with any regulation. The legal mapping for each
              client is their advisor&apos;s work.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-20 border-t border-line pt-10">
            <p className="mb-8 text-xs uppercase tracking-[0.35em] text-bone">
              What comes next
            </p>
            <p className="max-w-2xl leading-7 text-bone">
              Paid pilots with closed scope: one company, one Excel format,
              one PDF format, one or two real closes, measurable success
              criteria, and a decision date. Pilot pricing is confirmed on
              the call, based on scope. No free pilots in exchange for
              feedback — without payment there is no demand signal.
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-paper">
              Manage properties in South Florida and the monthly close takes
              hours? Request a private 30–40 minute demo with one real month
              of your files: you operate, I watch.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-paper px-8 py-4 text-sm font-medium text-black transition hover:scale-105"
              >
                Start a Conversation <ArrowUpRight size={16} />
              </Link>
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-8 py-4 text-sm font-medium text-paper transition hover:border-paper"
              >
                Or preview the demo with sample data{" "}
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
