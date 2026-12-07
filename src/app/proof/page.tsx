import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ArrowUpRight } from "lucide-react";
import { Kicker, SectionTitle } from "@/components/stratovane/ui";
import SimulatorLoader from "@/components/stratovane/simulator-loader";
import { COMPANY, PRODUCT } from "@/lib/brand";
import { MODEL_LIMITATIONS } from "@/lib/model-limitations";
import { SOURCES } from "@/lib/sources";

export const metadata: Metadata = {
  title: `Proof and model · ${COMPANY}`,
  description:
    "The Cryostat Inc. heat-balance model: default outputs, live simulator, literature benchmark, known limitations, and the tests that have not been done yet.",
};

const DEFAULT_RESULTS = [
  {
    surface: "Bare aluminum, oxidized",
    temperature: "+23.0 °C",
    note: "Baseline case in the model",
    cool: false,
  },
  {
    surface: "Generic white reference",
    temperature: "+1.1 °C",
    note: "Generic white coating, not the team's material",
    cool: false,
  },
  {
    surface: `${PRODUCT} AAO (literature optics)`,
    temperature: "−6.6 °C",
    note: "Literature target, not measured",
    cool: true,
  },
];

const GLOSSARY = [
  {
    term: "Radiative cooling",
    definition:
      "Rejecting heat by emitting infrared radiation to a colder sky instead of relying only on the surrounding air.",
  },
  {
    term: "Atmospheric window",
    definition:
      "The roughly 8–13 µm infrared band where the atmosphere is relatively transparent, so a surface can radiate to space rather than being absorbed by the air above it.",
  },
  {
    term: "Solar absorptance (α)",
    definition:
      "The fraction of incoming sunlight a surface absorbs. A lower value means less solar heating.",
  },
  {
    term: "Infrared emissivity (ε)",
    definition:
      "How efficiently a surface emits infrared radiation. A higher value in the atmospheric window is better for cooling.",
  },
  {
    term: "Anodic porous alumina (AAO)",
    definition:
      "A porous aluminum oxide layer grown electrochemically from an aluminum surface, rather than glued or painted on.",
  },
  {
    term: "HALE",
    definition:
      "High-altitude long-endurance aircraft. The stratospheric avionics case in the model is a HALE-type application.",
  },
  {
    term: "Convection coefficient (h)",
    definition:
      "Heat transferred to or from the surrounding air per square metre per kelvin. It depends strongly on wind speed, altitude and geometry.",
  },
  {
    term: "Steady state",
    definition:
      "A solution where temperatures are no longer changing with time. The default table and altitude sweep are steady-state results.",
  },
  {
    term: "Transient",
    definition: "A time-dependent solution, used here for a 24-hour day/night cycle.",
  },
  {
    term: "Monte Carlo",
    definition:
      "Repeating the model with uncertain inputs sampled from ranges, producing a distribution rather than a single temperature.",
  },
  {
    term: "Benchmark vs validation",
    definition:
      "A benchmark compares the model with published data. Validation would require confirming it against independent measurements of the team's own hardware. This site claims the former, not the latter.",
  },
  {
    term: "Model output",
    definition:
      "A number computed by the heat-balance model. It is not a laboratory measurement or a flight result.",
  },
];

const PROOF_STEPS = [
  {
    title: "Optical coupon measurement",
    detail:
      "Measure solar absorptance and infrared emissivity of a coating grown by the team with a spectrophotometer and FTIR, then compare with the literature targets used in the model.",
    status: "Not done",
  },
  {
    title: "Controlled outdoor test",
    detail:
      "Run treated and untreated boxes side by side under the same sun and wind, with temperature, irradiance and weather logged. This tests the heat-balance model, not just the coating.",
    status: "Not done",
  },
  {
    title: "Stratospheric or flight test",
    detail:
      "Test the enclosure at altitude where the air is thin and the sky is cold. This is the only way to support an aviation performance claim.",
    status: "Not done",
  },
  {
    title: "Durability and lifetime",
    detail:
      "Abrasion, UV exposure, thermal cycling, corrosion and contamination. A passive surface still has to survive the environment it is sold into.",
    status: "Not done",
  },
  {
    title: "Manufacturing and cost",
    detail:
      "Demonstrate a repeatable process on real enclosure geometries and publish a cost per unit area. No cost claim is made on this site.",
    status: "Not done",
  },
];

export default function ProofPage() {
  return (
    <div className="page-shell">
      <div className="shell stack-sections">
        <section className="page-hero">
          <div>
            <Kicker>Proof and limitations</Kicker>
            <h1>A model you can interrogate, not a performance claim.</h1>
            <div className="page-meta">Live Python heat-balance model · literature optics</div>
          </div>
          <p>
            Everything below is a heat-balance model output unless it is explicitly labelled as
            literature or as a planned test. The team has not measured its own coating, flown a
            prototype, or published customer data.
          </p>
        </section>

        <div className="caveat flex gap-3">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <p>
            <strong>Read this first.</strong> The model is benchmarked against one published ground
            test, not validated against a measurement of the team&apos;s own coating. Convection is
            an assumed input and the largest lever in the result, so the same surface can look
            excellent or marginal depending on the wind assumption.
          </p>
        </div>

        <section>
          <SectionTitle
            eyebrow="Default result"
            sub="Default conditions: 20 km altitude, 20 W electronics load, 5 m/s assumed wind, clear sky, literature optical properties. Values are steady-state model outputs."
          >
            The default case.
          </SectionTitle>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Surface</th>
                  <th>Electronics temperature</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {DEFAULT_RESULTS.map((row) => (
                  <tr key={row.surface}>
                    <td className="cell-strong">{row.surface}</td>
                    <td className={row.cool ? "cell-mono cell-cool" : "cell-mono"}>{row.temperature}</td>
                    <td className="cell-note">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="note mt-4">
            In this scenario the treated surface is about 30 K cooler than bare aluminum and about 8
            K cooler than the white reference. That is a model result under an assumed wind, not a
            measured product result. Change the wind in the simulator and the gap changes.
          </p>
        </section>

        <section>
          <SectionTitle
            eyebrow="Live simulator"
            sub="The live simulator calls the Python heat-balance model. If the physics service is offline, the static result and limitations above and below still stand."
          >
            Interrogate the model.
          </SectionTitle>
          <div className="sim-scope">
            <SimulatorLoader />
          </div>
        </section>

        <section id="limitations">
          <SectionTitle
            eyebrow="Known limitations"
            sub="These are the caveats that travel with the model results on this site. They are listed in full rather than hidden in a footnote."
          >
            What the model does not do.
          </SectionTitle>
          <ul className="grid gap-1 border border-[var(--line)] bg-[var(--line)] md:grid-cols-2">
            {MODEL_LIMITATIONS.map((limitation, i) => (
              <li key={limitation} className="flex gap-3 bg-white px-5 py-4">
                <span className="mono text-[10px] text-[var(--line-strong)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[13px] leading-relaxed text-[var(--muted-ink)]">
                  {limitation}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="glossary">
          <SectionTitle
            eyebrow="Glossary"
            sub="Plain-language definitions for the terms used on this site. If a term is ambiguous, this is the meaning intended here."
          >
            Terms, defined.
          </SectionTitle>
          <dl className="glossary">
            {GLOSSARY.map((item) => (
              <div key={item.term}>
                <dt>{item.term}</dt>
                <dd>{item.definition}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <SectionTitle
            eyebrow="Literature benchmark"
            sub="The model is compared with one published ground test. The comparison is documented, including the places where the definitions do not match."
          >
            A benchmark, not validation.
          </SectionTitle>
          <div className="split">
            <div className="panel" style={{ padding: 30 }}>
              <h3>CSIC ground test (Díaz-Lobo et al. 2024)</h3>
              <p className="mt-3">
                The paper reports an 8.0 °C contrast and a 175 W/m² peak cooling figure. The model
                does not reproduce both numbers exactly, because the paper&apos;s reference is an
                insulated empty box rather than a bare-aluminum contrast, and its peak figure uses a
                different convection assumption. The gap is shown in the simulator&apos;s benchmark
                tab instead of being tuned away.
              </p>
              <p className="note mt-4">
                This is a benchmark exercise. It does not establish that a STRATOVANE coating would
                perform the same way, because no team coating has been measured yet.
              </p>
            </div>
            <div className="panel" style={{ padding: 30 }}>
              <h3>What the benchmark does support</h3>
              <ul className="bullet-list mt-4">
                <li>
                  The heat-balance structure can reproduce the order of magnitude of a published
                  radiative-cooling result.
                </li>
                <li>The model is transparent about which terms dominate, especially convection.</li>
                <li>Every correction is recorded in the activity log.</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <SectionTitle
            eyebrow="What would count"
            sub="If the team wants to move from a model to a product claim, these are the tests that would count. None of them has been completed."
          >
            The evidence that would change the claim.
          </SectionTitle>
          <div className="border border-[var(--line)]">
            {PROOF_STEPS.map((step) => (
              <div
                key={step.title}
                className="flex flex-col gap-2 border-b border-[var(--line)] px-5 py-4 last:border-b-0 sm:flex-row sm:items-start sm:gap-6"
              >
                <div className="min-w-0 flex-1">
                  <h3 className="text-[14px] font-semibold text-[var(--ink)]">{step.title}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-[var(--muted-ink)]">
                    {step.detail}
                  </p>
                </div>
                <span className="chip chip-amber shrink-0">{step.status}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle eyebrow="Sources" sub="The primary sources the model and public claims depend on.">
            What the model rests on.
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
            <h2>Want to review the model with us?</h2>
            <p>
              We welcome technical review, especially from thermal engineers and radiative-cooling
              groups. If you find an error, we want to know.
            </p>
          </div>
          <div className="cta-actions">
            <Link href="/contact" className="button button-amber">
              Contact the team <ArrowUpRight size={16} aria-hidden />
            </Link>
            <Link href="/progress" className="button button-ghost-light">
              See the activity log <ArrowUpRight size={16} aria-hidden />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
