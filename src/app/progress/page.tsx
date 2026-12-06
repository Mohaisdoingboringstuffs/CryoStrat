import type { Metadata } from "next";
import Link from "next/link";
import { Kicker, PlaceholderBlock, SectionTitle } from "@/components/stratovane/ui";
import Activity from "@/components/stratovane/activity";
import { activityData } from "@/lib/content";
import { COMPANY } from "@/lib/brand";

export const metadata: Metadata = {
  title: `Progress and roadmap · ${COMPANY}`,
  description:
    "What Cryostat Inc. has built, what has been benchmarked, what is still missing, and the dated engineering activity log.",
};

const STATUS_GROUPS = [
  {
    label: "Built",
    tone: "border-emerald-200 bg-emerald-50/50",
    items: [
      "Python heat-balance model with a public simulator",
      "Altitude sweep, 24 h transient, spectral, uncertainty and benchmark views",
      "Startup website with product, market, proof, progress, team and contact pages",
      "Dated audit log of corrections and assumptions",
    ],
  },
  {
    label: "Benchmarked",
    tone: "border-sky-200 bg-sky-50/50",
    items: [
      "Model compared with the CSIC ground-test case (Díaz-Lobo et al. 2024)",
      "Definition mismatches documented rather than tuned away",
      "Convection sensitivity exposed as a first-class result",
    ],
  },
  {
    label: "Missing",
    tone: "border-amber-200 bg-amber-50/60",
    items: [
      "Physical coupon or enclosure prototype",
      "Measured solar absorptance and infrared emissivity of the team's coating",
      "Outdoor, altitude or flight test",
      "Durability and lifetime data",
      "Manufacturing process, yield and cost",
      "Customer pilot, letter of intent or paid engagement",
    ],
  },
];

const ROADMAP = [
  {
    horizon: "Next 3 months",
    items: [
      "Build and measure the first physical coupon; publish the optical results and test conditions.",
    ],
  },
  {
    horizon: "Next 6–12 months",
    items: [
      "Run an outdoor comparison against an untreated aluminum reference.",
    ],
  },
];

export default function ProgressPage() {
  return (
    <div className="space-y-14">
      <section>
        <Kicker>Progress and roadmap</Kicker>
        <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-zinc-950 md:text-4xl">
          What exists, what is simulated, and what is still a plan.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600">
          {COMPANY} publishes its engineering record because the difference between a model and a
          product matters. The status groups below are deliberately conservative, and the activity
          log is the dated source of truth.
        </p>
      </section>

      <section>
        <SectionTitle sub="No item moves from 'missing' to 'built' until there is evidence that can be shown to someone else.">
          Current status
        </SectionTitle>
        <div className="grid gap-4 lg:grid-cols-3">
          {STATUS_GROUPS.map((group) => (
            <div key={group.label} className={`rounded-lg border p-5 ${group.tone}`}>
              <h2 className="text-sm font-semibold text-zinc-950">{group.label}</h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-700">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle sub="The roadmap is intentionally written as work to complete, not as traction already earned.">
          Roadmap
        </SectionTitle>
        <div className="grid gap-4 md:grid-cols-2">
          {ROADMAP.map((phase) => (
            <div key={phase.horizon} className="rounded-lg border border-zinc-200 p-5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-orange-600">
                {phase.horizon}
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-600">
                {phase.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-4 border-l-2 border-orange-500 bg-orange-50/70 px-4 py-3 text-sm leading-relaxed text-orange-950">The next decision is practical: whether the first measured coupon supports an outdoor test and a conversation with a pilot partner.</p>
      </section>

      <section>
        <SectionTitle sub="Every meaningful correction, benchmark and site change is recorded here with a date.">
          Activity log
        </SectionTitle>
        <Activity data={activityData} />
      </section>

      <section className="rounded-lg bg-zinc-950 px-6 py-8 text-white">
        <h2 className="text-2xl font-semibold tracking-tight">Follow the work, or challenge it.</h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-300">
          The fastest way to evaluate the project is to read the model, then ask what would change
          our mind. We are looking for technical reviewers and pilot partners.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/proof"
            className="inline-flex min-h-11 items-center rounded-md bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-100"
          >
            Review the model
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center rounded-md border border-zinc-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-zinc-500"
          >
            Talk to the team
          </Link>
        </div>
      </section>
    </div>
  );
}
