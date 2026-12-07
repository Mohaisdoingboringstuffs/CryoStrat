import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Kicker, SectionTitle } from "@/components/stratovane/ui";
import { CATEGORY, COMPANY, PRODUCT } from "@/lib/brand";
import { SOURCES } from "@/lib/sources";

export const metadata: Metadata = {
  title: `Markets · ${COMPANY}`,
  description:
    "Cryostat Inc. market focus: high-altitude avionics as the beachhead, adjacent passive-cooling applications as hypotheses, and the evidence still to be produced.",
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
    <div className="page-shell">
      <div className="shell stack-sections">
        <section className="page-hero">
          <div>
            <Kicker>Markets · {CATEGORY}</Kicker>
            <h1>Start where the physics and the customer problem line up.</h1>
            <div className="page-meta">Beachhead first · adjacent segments are hypotheses</div>
          </div>
          <p>
            {COMPANY} is not claiming a broad market yet. The current evidence is strongest for
            high-altitude avionics. Everything else on this page is a hypothesis that has to be
            tested with customers and measurements.
          </p>
        </section>

        <section>
          <SectionTitle
            eyebrow="Beachhead"
            sub="The one segment the team has actually built its model around. This is a beachhead, not a proven market."
          >
            High-altitude avionics.
          </SectionTitle>
          <div className="card-grid-2">
            <div className="panel" style={{ padding: 30 }}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip">Beachhead</span>
                <span className="chip chip-quiet">Literature-documented problem</span>
              </div>
              <h3 className="mt-4 text-2xl font-medium tracking-[-0.03em] text-[var(--green)]">
                Stratospheric avionics enclosures
              </h3>
              <p className="mt-3">
                At 20 km the air is thin and cold, but the sun load is high. DLR&apos;s 2022 study
                predicts an unmitigated avionics unit can reach +190 °C, and its proposed
                mitigations are passive paints, conductive plates and heat sinks. That is the same
                design family {PRODUCT} is aimed at, with a surface designed to be grown from the
                enclosure rather than added to it.
              </p>
              <p className="mt-3">
                The model is built around this case because the problem is documented, the
                environment is measurable, and a passive surface has a clear value proposition where
                fans and pumps are weak.
              </p>
            </div>
            <div className="panel" style={{ padding: 30 }}>
              <h3>What must be true</h3>
              <ul className="bullet-list mt-4">
                <li>The coating survives altitude, UV and thermal cycling.</li>
                <li>The measured optics match the literature targets.</li>
                <li>The enclosure sees enough sky for radiation to matter.</li>
                <li>A manufacturer will test a treated enclosure.</li>
              </ul>
              <div className="mt-6 border-t border-[var(--line)] pt-5">
                <p className="note">
                  The next evidence is a measured coupon, not a market-size estimate. Until that
                  exists, the beachhead stays a technical hypothesis.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <SectionTitle
            eyebrow="Adjacent segments"
            sub="These are potential applications, not demonstrated markets. Each row states what is missing before it could become a real target."
          >
            Where the same physics might apply.
          </SectionTitle>
          <div className="table-wrap">
            <table className="data-table" style={{ minWidth: 940 }}>
              <thead>
                <tr>
                  <th>Segment</th>
                  <th>Status</th>
                  <th>Why it could fit</th>
                  <th>Evidence today</th>
                  <th>Next test</th>
                </tr>
              </thead>
              <tbody>
                {SEGMENTS.map((row) => (
                  <tr key={row.segment}>
                    <td className="cell-strong">{row.segment}</td>
                    <td>
                      <span className={row.status === "Long-term" ? "chip chip-quiet" : "chip"}>
                        {row.status}
                      </span>
                    </td>
                    <td>{row.fit}</td>
                    <td className="cell-note">{row.evidence}</td>
                    <td className="cell-note">{row.next}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <SectionTitle
            eyebrow="Competition"
            sub="A qualitative comparison, not a measured benchmark. The STRATOVANE row is a concept with literature optics."
          >
            Different approaches, different limits.
          </SectionTitle>
          <div className="table-wrap">
            <table className="data-table" style={{ minWidth: 700 }}>
              <thead>
                <tr>
                  <th>Approach</th>
                  <th>Strength</th>
                  <th>Main limit</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row) => (
                  <tr key={row.approach}>
                    <td className="cell-strong">{row.approach}</td>
                    <td>{row.strength}</td>
                    <td className="cell-note">{row.limit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <div className="caveat">
            <strong>What this page does not claim.</strong>
            <ul className="bullet-list mt-3" style={{ color: "#4d3a08" }}>
              <li>No customers, letters of intent, pilots or revenue.</li>
              <li>No market-size estimate or growth rate.</li>
              <li>No regulatory approval or flight heritage.</li>
              <li>No claim that adjacent segments are equivalent to aviation.</li>
            </ul>
          </div>
        </section>

        <section>
          <SectionTitle eyebrow="Sources" sub="The primary scientific anchors for the beachhead.">
            What the market case depends on.
          </SectionTitle>
          <div className="source-grid">
            {SOURCES.map((source) => (
              <a key={source.label} href={source.url} target="_blank" rel="noreferrer" className="source-card">
                <h3>{source.label}</h3>
                <p>{source.detail}</p>
                <span className="source-open">
                  Open source <ArrowUpRight size={12} aria-hidden />
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className="inline-cta">
          <div>
            <h2>Have a real cooling problem?</h2>
            <p>
              We are looking for one or two design partners who can share an enclosure, an operating
              profile and a test site. A pilot does not have to be aviation to be useful.
            </p>
          </div>
          <div className="cta-actions">
            <Link href="/contact" className="button button-amber">
              Start a conversation <ArrowUpRight size={16} aria-hidden />
            </Link>
            <Link href="/product" className="button button-ghost-light">
              See the product <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
