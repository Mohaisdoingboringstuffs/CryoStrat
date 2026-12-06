import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { Kicker, PlaceholderBlock, SectionTitle } from "@/components/stratovane/ui";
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
  },
  {
    surface: "Generic white reference",
    temperature: "+1.1 °C",
    note: "Placeholder white coating",
  },
  {
    surface: `${PRODUCT} AAO (literature optics)`,
    temperature: "−6.6 °C",
    note: "Literature target, not measured",
  },
];

const GLOSSARY = [
  {
    term: "Radiative cooling",
    definition: "Rejecting heat by emitting infrared radiation to a colder sky instead of relying only on the surrounding air.",
  },
  {
    term: "Atmospheric window",
    definition: "The roughly 8–13 µm infrared band where the atmosphere is relatively transparent, so a surface can radiate to space rather than being absorbed by the air above it.",
  },
  {
    term: "Solar absorptance (α)",
    definition: "The fraction of incoming sunlight a surface absorbs. A lower value means less solar heating.",
  },
  {
    term: "Infrared emissivity (ε)",
    definition: "How efficiently a surface emits infrared radiation. A higher value in the atmospheric window is better for cooling.",
  },
  {
    term: "Anodic porous alumina (AAO)",
    definition: "A porous aluminum oxide layer grown electrochemically from an aluminum surface, rather than glued or painted on.",
  },
  {
    term: "HALE",
    definition: "High-altitude long-endurance aircraft. The stratospheric avionics case in the model is a HALE-type application.",
  },
  {
    term: "Convection coefficient (h)",
    definition: "Heat transferred to or from the surrounding air per square metre per kelvin. It depends strongly on wind speed, altitude and geometry.",
  },
  {
    term: "Steady state",
    definition: "A solution where temperatures are no longer changing with time. The default table and altitude sweep are steady-state results.",
  },
  {
    term: "Transient",
    definition: "A time-dependent solution, used here for a 24-hour day/night cycle.",
  },
  {
    term: "Monte Carlo",
    definition: "Repeating the model with uncertain inputs sampled from ranges, producing a distribution rather than a single temperature.",
  },
  {
    term: "Benchmark vs validation",
    definition: "A benchmark compares the model with published data. Validation would require confirming it against independent measurements of the team's own hardware. This site claims the former, not the latter.",
  },
  {
    term: "Model output",
    definition: "A number computed by the heat-balance model. It is not a laboratory measurement or a flight result.",
  },
];

const PROOF_STEPS = [  {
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
    <div className="space-y-14">
      <section>
        <Kicker>Proof and limitations</Kicker>
        <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-zinc-950 md:text-4xl">
          A model you can interrogate, not a performance claim.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600">
          Everything below is a heat-balance model output unless it is explicitly labelled as
          literature or as a planned test. The team has not measured its own coating, flown a
          prototype, or published customer data.
        </p>

        <div className="mt-6 flex gap-3 rounded-lg border border-amber-200 bg-amber-50/60 px-4 py-3 text-sm leading-relaxed text-amber-900">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <p>
            <span className="font-semibold">Read this first.</span> The model is benchmarked
            against one published ground test, not validated against a measurement of the team's
            own coating.
            Convection is an assumed input and the largest lever in the result, so the same
            surface can look excellent or marginal depending on the wind assumption.
          </p>
        </div>
      </section>

      <section>
        <SectionTitle sub="Default conditions: 20 km altitude, 20 W electronics load, 5 m/s assumed wind, clear sky, literature optical properties. Values are steady-state model outputs.">
          Default model result
        </SectionTitle>

        <div className="overflow-x-auto rounded-lg border border-zinc-200">
          <table className="w-full min-w-[620px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50 text-left text-xs uppercase tracking-wider text-zinc-400">
                <th className="px-4 py-2.5 font-medium">Surface</th>
                <th className="px-4 py-2.5 font-medium">Electronics temperature</th>
                <th className="px-4 py-2.5 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="font-mono text-[13px] tabular-nums">
              {DEFAULT_RESULTS.map((row) => (
                <tr key={row.surface} className="border-b border-zinc-100 last:border-0">
                  <td className="px-4 py-2.5 font-sans text-zinc-700">{row.surface}</td>
                  <td className="px-4 py-2.5">{row.temperature}</td>
                  <td className="px-4 py-2.5 font-sans text-zinc-500">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-zinc-500">
          In this scenario the treated surface is about 30 K cooler than bare aluminum and about
          8 K cooler than the white reference. That is a model result under an assumed wind, not
          a measured product result. Change the wind in the simulator and the gap changes.
        </p>
      </section>

      <section>
        <SectionTitle sub="The live simulator calls the Python heat-balance model. If the physics service is offline, the static result and limitations above and below still stand.">
          Live simulator
        </SectionTitle>
        <SimulatorLoader />
      </section>

      <section>
        <SectionTitle sub="These are the caveats that travel with the model results on this site. They are listed in full rather than hidden in a footnote.">
          Known limitations
        </SectionTitle>
        <ul className="grid gap-3 md:grid-cols-2">
          {MODEL_LIMITATIONS.map((limitation, i) => (
            <li
              key={limitation}
              className="flex gap-3 rounded-lg border border-zinc-200 px-4 py-3 text-sm leading-relaxed text-zinc-600"
            >
              <span className="font-mono text-[11px] text-zinc-300">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{limitation}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="glossary">
        <SectionTitle sub="Plain-language definitions for the terms used on this site. If a term is ambiguous, this is the meaning intended here.">
          Glossary
        </SectionTitle>
        <dl className="grid gap-x-8 gap-y-4 md:grid-cols-2">
          {GLOSSARY.map((item) => (
            <div key={item.term}>
              <dt className="text-sm font-semibold text-zinc-950">{item.term}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-zinc-600">{item.definition}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <SectionTitle sub="The model is compared with one published ground test. The comparison is documented, including the places where the definitions do not match.">
          Literature benchmark
        </SectionTitle>
        <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
          <div className="rounded-lg border border-zinc-200 p-5">
            <h3 className="text-sm font-semibold text-zinc-950">
              CSIC ground test (Díaz-Lobo et al. 2024)
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              The paper reports an 8.0 °C contrast and a 175 W/m² peak cooling figure. The model
              does not reproduce both numbers exactly, because the paper&apos;s reference is an
              insulated empty box rather than a bare-aluminum contrast, and its peak figure uses a
              different convection assumption. The gap is shown in the simulator&apos;s benchmark
              tab instead of being tuned away.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-zinc-500">
              This is a benchmark exercise. It does not establish that a STRATOVANE coating would
              perform the same way, because no team coating has been measured yet.
            </p>
          </div>
          <div className="rounded-lg border border-zinc-200 p-5">
            <h3 className="text-sm font-semibold text-zinc-950">What the benchmark does support</h3>
            <ul className="mt-2 space-y-2 text-sm leading-relaxed text-zinc-600">
              <li>The heat-balance structure can reproduce the order of magnitude of a published radiative-cooling result.</li>
              <li>The model is transparent about which terms dominate, especially convection.</li>
              <li>Every correction is recorded in the activity log.</li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <SectionTitle sub="If the team wants to move from a model to a product claim, these are the tests that would count. None of them has been completed.">
          What would count as proof
        </SectionTitle>
        <div className="divide-y divide-zinc-200 rounded-lg border border-zinc-200">
          {PROOF_STEPS.map((step) => (
            <div key={step.title} className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-start sm:gap-6">
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold text-zinc-950">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-zinc-600">{step.detail}</p>
              </div>
              <span className="shrink-0 rounded-sm bg-amber-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-900">
                {step.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle sub="The primary sources the model and public claims depend on.">
          Sources
        </SectionTitle>
        <div className="grid gap-4 md:grid-cols-3">
          {SOURCES.map((source) => (
            <a
              key={source.label}
              href={source.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-zinc-200 px-4 py-4 transition-colors hover:border-zinc-400"
            >
              <p className="text-sm font-semibold text-zinc-950">{source.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-500">{source.detail}</p>
            </a>
          ))}
        </div>
        <div className="mt-6">
          <PlaceholderBlock>
            No additional team test reports are published yet. This page links only to sources the
            team has read and used in the model.
          </PlaceholderBlock>
        </div>
      </section>

      <section className="rounded-lg bg-zinc-950 px-6 py-8 text-white">
        <h2 className="text-2xl font-semibold tracking-tight">Want to review the model with us?</h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-300">
          We welcome technical review, especially from thermal engineers and radiative-cooling
          groups. If you find an error, we want to know.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center rounded-md bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-100"
          >
            Contact the team
          </Link>
          <Link
            href="/progress"
            className="inline-flex min-h-11 items-center rounded-md border border-zinc-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-zinc-500"
          >
            See the activity log
          </Link>
        </div>
      </section>
    </div>
  );
}
