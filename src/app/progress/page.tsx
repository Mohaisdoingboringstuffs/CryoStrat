import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Kicker, SectionTitle } from "@/components/stratovane/ui";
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
    tone: "built",
    items: [
      "Python heat-balance model with a public simulator",
      "Altitude sweep, 24 h transient, spectral, uncertainty and benchmark views",
      "Startup website with product, market, proof, progress, team and contact pages",
      "Dated audit log of corrections and assumptions",
    ],
  },
  {
    label: "Benchmarked",
    tone: "benchmarked",
    items: [
      "Model compared with the CSIC ground-test case (Díaz-Lobo et al. 2024)",
      "Definition mismatches documented rather than tuned away",
      "Convection sensitivity exposed as a first-class result",
    ],
  },
  {
    label: "Missing",
    tone: "missing",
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
    items: ["Run an outdoor comparison against an untreated aluminum reference."],
  },
];

export default function ProgressPage() {
  return (
    <div className="page-shell">
      <div className="shell stack-sections">
        <section className="page-hero">
          <div>
            <Kicker>Progress and roadmap</Kicker>
            <h1>What exists, what is simulated, and what is still a plan.</h1>
            <div className="page-meta">Dated record · conservative status groups</div>
          </div>
          <p>
            {COMPANY} publishes its engineering record because the difference between a model and a
            product matters. The status groups below are deliberately conservative, and the activity
            log is the dated source of truth.
          </p>
        </section>

        <section>
          <SectionTitle
            eyebrow="Current status"
            sub="No item moves from 'missing' to 'built' until there is evidence that can be shown to someone else."
          >
            The state of the work.
          </SectionTitle>
          <div className="status-grid">
            {STATUS_GROUPS.map((group) => (
              <div key={group.label} className={`status-col ${group.tone}`}>
                <h3>{group.label}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle
            eyebrow="Roadmap"
            sub="The roadmap is intentionally written as work to complete, not as traction already earned."
          >
            The next testable steps.
          </SectionTitle>
          <div className="card-grid-2">
            {ROADMAP.map((phase, index) => (
              <div key={phase.horizon} className="panel" style={{ padding: 28 }}>
                <span className="panel-index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{phase.horizon}</h3>
                <ul className="bullet-list mt-4">
                  {phase.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="caveat mt-5">
            The next decision is practical: whether the first measured coupon supports an outdoor
            test and a conversation with a pilot partner.
          </div>
        </section>

        <section>
          <SectionTitle
            eyebrow="Activity log"
            sub="Every meaningful correction, benchmark and site change is recorded here with a date."
          >
            Work in the open.
          </SectionTitle>
          <Activity data={activityData} />
        </section>

        <section className="inline-cta">
          <div>
            <h2>Follow the work, or challenge it.</h2>
            <p>
              The fastest way to evaluate the project is to read the model, then ask what would
              change our mind. We are looking for technical reviewers and pilot partners.
            </p>
          </div>
          <div className="cta-actions">
            <Link href="/proof" className="button button-amber">
              Review the model <ArrowUpRight size={16} aria-hidden />
            </Link>
            <Link href="/contact" className="button button-ghost-light">
              Talk to the team <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
