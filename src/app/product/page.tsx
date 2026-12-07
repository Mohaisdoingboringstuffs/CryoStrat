import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Kicker, SectionTitle } from "@/components/stratovane/ui";
import HowItWorks from "@/components/stratovane/how-it-works";
import { COMPANY, PRODUCT } from "@/lib/brand";
import { SOURCES } from "@/lib/sources";

export const metadata: Metadata = {
  title: `Product and technology · ${COMPANY}`,
  description:
    "The Cryostat Inc. passive radiative cooling treatment for aluminum electronics enclosures: how it works, what the literature supports, and what is not yet measured.",
};

const SPECS = [
  {
    label: "Substrate",
    value: "Aluminum enclosure",
    status: "Model assumption",
    note: "The current model uses a 6061-T6 prototype box, not a customer enclosure.",
  },
  {
    label: "Surface layer",
    value: "Anodic porous alumina, ~12 µm",
    status: "Literature target",
    note: "The 12 µm / ~10% porosity case is the CSIC benchmark, not a team recipe.",
  },
  {
    label: "Solar absorptance",
    value: "α ≈ 0.10",
    status: "Literature target",
    note: "Not yet measured on a team coupon.",
  },
  {
    label: "IR emissivity",
    value: "ε ≈ 0.95 in 8–13 µm",
    status: "Literature target",
    note: "Not yet measured on a team coupon.",
  },
  {
    label: "Added mass",
    value: "≈ 17 g/m² net",
    status: "Derived",
    note: "Independent re-derivation from the oxide thickness; not a measured coupon.",
  },
  {
    label: "Operating power for cooling",
    value: "0 W",
    status: "Design intent",
    note: "The cooling path uses no fan, pump or compressor.",
  },
  {
    label: "Moving parts",
    value: "None in the cooling path",
    status: "Design intent",
    note: "The surface is the structure; there is no added machinery.",
  },
  {
    label: "Durability",
    value: "Not yet measured",
    status: "Not yet tested",
    note: "Abrasion, UV, thermal cycling and corrosion data are still needed.",
  },
];

const FAQ = [
  {
    q: "Is this a paint or a film?",
    a: "No. The concept grows a porous oxide layer from the aluminum itself. That is different from a bonded film or a painted coating, which adds an interface that can delaminate or age.",
  },
  {
    q: "Does it work at night?",
    a: "The radiative path can continue at night, but the model also shows an overcooling risk: a high-emissivity surface with a clear sky view can drop below the electronics lower limit. Both overheating and overcooling need to be managed.",
  },
  {
    q: "Does it replace a heat sink or a fan?",
    a: "Not necessarily. It is a passive surface treatment that changes how the enclosure exchanges heat with the sky and the air. In many systems it would complement, not replace, existing thermal design.",
  },
  {
    q: "Has it been tested in flight?",
    a: "No flight test is claimed on this site. The current work is a heat-balance model, a literature benchmark and a public simulator. A physical coupon and outdoor test are next steps.",
  },
];

export default function ProductPage() {
  return (
    <div className="page-shell">
      <div className="shell stack-sections">
        <section className="page-hero">
          <div>
            <Kicker>Product and technology</Kicker>
            <h1>A passive radiative cooling treatment for aluminum electronics enclosures.</h1>
            <div className="page-meta">Model v1.0.0 · literature optics, not measured</div>
          </div>
          <p>
            {COMPANY} is developing {PRODUCT}: a surface treatment that is designed to reflect most
            sunlight and radiate heat through the infrared atmospheric window. The enclosure itself
            becomes the cooling surface, with no fan, pump or compressor in the cooling path.
          </p>
        </section>

        <div className="caveat">
          <strong>The first version is not a finished commercial product.</strong> It is a measured
          pilot on an aluminum enclosure, designed to establish optical performance, durability and
          a repeatable process.
        </div>

        <section>
          <SectionTitle
            eyebrow="Mechanism"
            sub="A schematic, not a to-scale engineering drawing. The optical values below are literature targets until the team publishes measured data."
          >
            How it works.
          </SectionTitle>
          <HowItWorks />
        </section>

        <section>
          <SectionTitle
            eyebrow="Specification"
            sub="Every row is labelled by evidence status. Literature targets are not measurements, and design intent is not a test result."
          >
            What the treatment is designed to do.
          </SectionTitle>
          <div className="table-wrap">
            <table className="data-table" style={{ minWidth: 760 }}>
              <thead>
                <tr>
                  <th>Property</th>
                  <th>Value</th>
                  <th>Status</th>
                  <th>Note</th>
                </tr>
              </thead>
              <tbody>
                {SPECS.map((spec) => (
                  <tr key={spec.label}>
                    <td className="cell-strong">{spec.label}</td>
                    <td className="cell-mono">{spec.value}</td>
                    <td>
                      <span className="spec-status">{spec.status}</span>
                    </td>
                    <td className="cell-note">{spec.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <SectionTitle eyebrow="Evidence status">
            What exists, and what does not.
          </SectionTitle>
          <div className="card-grid-2">
            <div className="panel" style={{ padding: 28 }}>
              <h3>What the team has actually built</h3>
              <ul className="bullet-list mt-4">
                <li>A Python heat-balance model with a public simulator.</li>
                <li>
                  A literature benchmark against the CSIC ground-test case, with definition
                  mismatches documented rather than tuned away.
                </li>
                <li>An open audit log of corrections and assumptions.</li>
                <li>
                  A qualitative comparison with heat sinks, fans, thermoelectric coolers, liquid
                  cooling, white paint and radiative films.
                </li>
              </ul>
            </div>
            <div className="panel" style={{ padding: 28 }}>
              <h3>What is still missing</h3>
              <ul className="bullet-list mt-4">
                <li>A physical team coupon or enclosure prototype.</li>
                <li>
                  Measured solar absorptance or infrared emissivity of the team&apos;s own coating.
                </li>
                <li>Outdoor, altitude or flight performance.</li>
                <li>Durability, manufacturing yield or cost at scale.</li>
                <li>A customer pilot.</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <SectionTitle
            eyebrow="Questions"
            sub="The answers below are deliberately conservative. They describe what is known today, not what the team hopes to prove later."
          >
            Questions judges and customers ask.
          </SectionTitle>
          <div className="faq">
            {FAQ.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
          <p className="note mt-4">
            <Link href="/proof#glossary" className="text-link">
              Read the technical glossary <ArrowUpRight size={14} aria-hidden />
            </Link>
          </p>
        </section>

        <section>
          <SectionTitle eyebrow="Sources" sub="The primary scientific sources used on this site.">
            What the work stands on.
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
            <h2>Interested in a pilot?</h2>
            <p>
              We are looking for enclosure manufacturers and operators who can help us move from a
              benchmarked model to a measured prototype.
            </p>
          </div>
          <div className="cta-actions">
            <Link href="/contact" className="button button-amber">
              Talk to the team <ArrowUpRight size={16} aria-hidden />
            </Link>
            <Link href="/proof" className="button button-ghost-light">
              Review the model <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
