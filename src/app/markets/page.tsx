import type { Metadata } from "next";
import Link from "next/link";
import { Kicker, PlaceholderBlock, SectionTitle } from "@/components/stratovane/ui";
import { CATEGORY, COMPANY, PRODUCT } from "@/lib/brand";
import { SOURCES } from "@/lib/sources";

export const metadata: Metadata = {
  title: `Markets · ${COMPANY}`,
  description:
    "Cryostat Inc. market focus: high-altitude avionics as the beachhead, adjacent passive-cooling applications as hypotheses, and the business model still to be defined.",
};

const SEGMENTS = [
  {
    segment: "Telecom and outdoor cabinets",
    status: "Potential",
    fit: "Outdoor enclosures face sun, heat and remote maintenance. Passive cooling could reduce cooling power and service visits.",
    evidence: "Hypothesis only; no customer discovery published.",
    next: "Interview operators and measure a representative cabinet.",
  },
  {
    segment: "Data centres",
    status: "Potential",
    fit: "Cooling is a major operating cost. A passive surface treatment could complement existing cooling.",
    evidence: "Not tested; data-centre heat densities and reliability requirements are different.",
    next: "Test whether the surface helps at realistic rack temperatures.",
  },
  {
    segment: "Solar inverters",
    status: "Potential",
    fit: "Outdoor power electronics run hot in direct sun and are often passively cooled already.",
    evidence: "Not tested; durability and safety requirements still need review.",
    next: "Outdoor side-by-side test with a manufacturer.",
  },
  {
    segment: "IoT and remote sensors",
    status: "Potential",
    fit: "Remote devices may have no reliable power and infrequent maintenance, so passive heat rejection is attractive.",
    evidence: "Not tested; small enclosures have different geometry and sky view.",
    next: "Characterise a small enclosure and its duty cycle.",
  },
  {
    segment: "Space electronics",
    status: "Long-term",
    fit: "Space platforms have limited convection and tight mass budgets, but the environment and qualification path are very different.",
    evidence: "No space-qualified material or test data.",
    next: "Do not pursue until the aviation case is measured.",
  },
];

const COMPARISON = [
  {
    approach: "Fan or heat sink",
    strength: "Cheap and understood",
    limit: "Needs airflow; fans wear out and draw power",
  },
  {
    approach: "Thermoelectric cooler",
    strength: "Active control",
    limit: "Adds electrical load and rejects more heat elsewhere",
  },
  {
    approach: "Liquid cooling",
    strength: "High heat flux",
    limit: "Pumps, fluid, leaks and maintenance",
  },
  {
    approach: "White paint or radiative film",
    strength: "Passive and established",
    limit: "Films can delaminate; paint can age or lose optical performance",
  },
  {
    approach: `${PRODUCT} (concept)`,
    strength: "Designed to be grown from the aluminum; no added machinery in the cooling path",
    limit: "Literature optics, no measured coupon, depends on sky view and convection",
  },
];

export default function MarketsPage() {
  return (
    <div className="space-y-14">
      <section>
        <Kicker>
          Markets · {CATEGORY}
        </Kicker>
        <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-zinc-950 md:text-4xl">
          Start where the physics and the customer problem line up.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600">
          {COMPANY} is not claiming a broad market yet. The current evidence is strongest for
          high-altitude avionics. Everything else on this page is a hypothesis that has to be
          tested with customers and measurements.
        </p>
      </section>

      <section>
        <SectionTitle sub="The one segment the team has actually built its model around. This is a beachhead, not a proven market.">
          Beachhead: high-altitude avionics
        </SectionTitle>
        <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
          <div className="rounded-lg border border-zinc-200 p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-sm bg-orange-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-orange-900">
                Beachhead
              </span>
              <span className="rounded-sm bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-600">
                Literature-documented problem
              </span>
            </div>
            <h3 className="mt-3 text-base font-semibold text-zinc-950">
              Stratospheric avionics enclosures
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              At 20 km the air is thin and cold, but the sun load is high. DLR&apos;s 2022 study
              predicts an unmitigated avionics unit can reach +190 °C, and its proposed mitigations
              are passive paints, conductive plates and heat sinks. That is the same design family{" "}
              {PRODUCT} is aimed at, with a surface designed to be grown from the enclosure rather
              than added to it.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              The model is built around this case because the problem is documented, the
              environment is measurable, and a passive surface has a clear value proposition where
              fans and pumps are weak.
            </p>
          </div>
          <div className="rounded-lg border border-zinc-200 p-5">
            <h3 className="text-sm font-semibold text-zinc-950">What must be true</h3>
            <ul className="mt-2 space-y-2 text-sm leading-relaxed text-zinc-600">
              <li>The coating survives altitude, UV and thermal cycling.</li>
              <li>The measured optics match the literature targets.</li>
              <li>The enclosure sees enough sky for radiation to matter.</li>
              <li>A manufacturer will test a treated enclosure.</li>
            </ul>
            <h3 className="mt-4 text-sm font-semibold text-zinc-950">First customer profile</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              <span className="text-amber-800">
                The first customer is likely to be an avionics or enclosure team that already owns a high-altitude thermal problem and can provide a representative test article.
              </span>
            </p>
          </div>
        </div>
      </section>

      <section>
        <SectionTitle sub="These are potential applications, not demonstrated markets. Each row states what is missing before it could become a real target.">
          Adjacent segments
        </SectionTitle>
        <div className="overflow-x-auto rounded-lg border border-zinc-200">
          <table className="w-full min-w-[900px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50 text-left text-xs uppercase tracking-wider text-zinc-400">
                <th className="px-4 py-2.5 font-medium">Segment</th>
                <th className="px-4 py-2.5 font-medium">Status</th>
                <th className="px-4 py-2.5 font-medium">Why it could fit</th>
                <th className="px-4 py-2.5 font-medium">Evidence today</th>
                <th className="px-4 py-2.5 font-medium">Next test</th>
              </tr>
            </thead>
            <tbody className="text-[13px]">
              {SEGMENTS.map((row) => (
                <tr key={row.segment} className="border-b border-zinc-100 last:border-0">
                  <td className="px-4 py-3 font-medium text-zinc-800">{row.segment}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-sm bg-zinc-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-600">
                      {row.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-zinc-600">{row.fit}</td>
                  <td className="px-4 py-3 text-zinc-500">{row.evidence}</td>
                  <td className="px-4 py-3 text-zinc-500">{row.next}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-zinc-400">
          No market-size figure is shown because the team has not produced a traceable estimate.
          Add one only with a source and a stated method.
        </p>
      </section>

      <section>
        <SectionTitle sub="The company still has to choose what it sells. The options below are mutually different businesses, not variations of the same pitch.">
          Business model
        </SectionTitle>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-zinc-200 p-4">
            <h3 className="text-sm font-semibold text-zinc-950">Coating service</h3>
            <p className="mt-1 text-sm leading-relaxed text-zinc-600">
              Treat customer aluminum enclosures at a partner facility. Revenue per part or per
              square metre; depends on process cost and logistics.
            </p>
          </div>
          <div className="rounded-lg border border-zinc-200 p-4">
            <h3 className="text-sm font-semibold text-zinc-950">Treated enclosure</h3>
            <p className="mt-1 text-sm leading-relaxed text-zinc-600">
              Sell a finished enclosure or a licensed design. Higher value per unit, but requires
              manufacturing, certification and inventory.
            </p>
          </div>
          <div className="rounded-lg border border-zinc-200 p-4">
            <h3 className="text-sm font-semibold text-zinc-950">License or pilot</h3>
            <p className="mt-1 text-sm leading-relaxed text-zinc-600">
              License the process to a manufacturer or run paid pilots. Lower capital, slower
              revenue, and the partner owns the customer relationship.
            </p>
          </div>
        </div>
        <div className="mt-4">
          <PlaceholderBlock>
            The commercial sequence is straightforward: start with paid technical pilots, then choose between a coating partnership and a process license after durability and repeatability are demonstrated.
          </PlaceholderBlock>
        </div>
      </section>

      <section>
        <SectionTitle sub="A qualitative comparison, not a measured benchmark. The STRATOVANE row is a concept with literature optics.">
          Competition
        </SectionTitle>
        <div className="overflow-x-auto rounded-lg border border-zinc-200">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50 text-left text-xs uppercase tracking-wider text-zinc-400">
                <th className="px-4 py-2.5 font-medium">Approach</th>
                <th className="px-4 py-2.5 font-medium">Strength</th>
                <th className="px-4 py-2.5 font-medium">Main limit</th>
              </tr>
            </thead>
            <tbody className="text-[13px]">
              {COMPARISON.map((row) => (
                <tr key={row.approach} className="border-b border-zinc-100 last:border-0">
                  <td className="px-4 py-2.5 font-medium text-zinc-800">{row.approach}</td>
                  <td className="px-4 py-2.5 text-zinc-600">{row.strength}</td>
                  <td className="px-4 py-2.5 text-zinc-500">{row.limit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-lg border border-amber-200 bg-amber-50/60 px-5 py-4">
        <h2 className="text-sm font-semibold text-amber-950">What this page does not claim</h2>
        <ul className="mt-2 grid gap-2 text-sm leading-relaxed text-amber-900/90 md:grid-cols-2">
          <li>No customers, letters of intent, pilots or revenue.</li>
          <li>No market-size estimate or growth rate.</li>
          <li>No regulatory approval or flight heritage.</li>
          <li>No claim that adjacent segments are equivalent to aviation.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
          Sources for the beachhead
        </h2>
        <ol className="mt-3 space-y-3">
          {SOURCES.map((source, i) => (
            <li key={source.label} className="flex gap-3">
              <span className="font-mono text-xs text-zinc-300">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center text-sm font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4 hover:decoration-orange-600"
                >
                  {source.label}
                </a>
                <p className="mt-0.5 text-xs text-zinc-500">{source.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-lg bg-zinc-950 px-6 py-8 text-white">
        <h2 className="text-2xl font-semibold tracking-tight">Have a real cooling problem?</h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-300">
          We are looking for one or two design partners who can share an enclosure, an operating
          profile and a test site. A pilot does not have to be aviation to be useful.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center rounded-md bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-100"
          >
            Start a conversation
          </Link>
          <Link
            href="/product"
            className="inline-flex min-h-11 items-center rounded-md border border-zinc-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-zinc-500"
          >
            See the product
          </Link>
        </div>
      </section>
    </div>
  );
}
