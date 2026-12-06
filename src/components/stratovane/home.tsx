import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Kicker, Placeholder, PlaceholderBlock, SectionTitle, Stat } from "./ui";
import HowItWorks from "./how-it-works";
import { CATEGORY, COMPANY, PRODUCT } from "@/lib/brand";
import { SOURCES } from "@/lib/sources";
import { MODEL_LIMITATIONS } from "@/lib/model-limitations";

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

const USE_CASES = [
  {
    title: "High-altitude avionics",
    label: "Flagship use case",
    body: "Thin air, high solar load and difficult maintenance access make thermal control hard. This is the use case the current model is built around.",
  },
  {
    title: "Telecom and outdoor cabinets",
    label: "Potential application",
    body: "Outdoor enclosures face sun, heat and remote maintenance. Passive cooling could reduce cooling power and service visits, but this is not yet demonstrated.",
  },
  {
    title: "Data centres",
    label: "Potential application",
    body: "Cooling is a major operating cost. A passive surface treatment could complement existing cooling, but data-centre performance has not been tested.",
  },
  {
    title: "IoT and remote sensors",
    label: "Potential application",
    body: "Remote devices may have no reliable power and infrequent maintenance. Passive heat rejection is attractive where fans and pumps are impractical.",
  },
  {
    title: "Solar inverters",
    label: "Potential application",
    body: "Outdoor power electronics run hot in direct sun. Passive cooling could help, but the operating profile and durability requirements still need testing.",
  },
  {
    title: "Aerospace and space electronics",
    label: "Potential application",
    body: "High-altitude and space platforms have limited convection and tight mass budgets. This is a long-term fit, not a demonstrated market for the team yet.",
  },
];

const COMPARISON = [
  {
    approach: "Heat sink",
    cooling: "Conducts heat to the surrounding air",
    power: "No",
    moving: "No",
    tradeoff: "Needs airflow; adds mass and volume",
  },
  {
    approach: "Fan",
    cooling: "Forced convection",
    power: "Yes",
    moving: "Yes",
    tradeoff: "Noise, wear, maintenance; weak in thin air",
  },
  {
    approach: "Thermoelectric cooler",
    cooling: "Active heat pump",
    power: "Yes",
    moving: "Usually a fan",
    tradeoff: "Additional electrical load and heat to reject",
  },
  {
    approach: "Liquid cooling",
    cooling: "Moves heat to a radiator",
    power: "Yes",
    moving: "Pump",
    tradeoff: "Fluid, leaks, maintenance and complexity",
  },
  {
    approach: "White paint",
    cooling: "Reflects sunlight and emits infrared",
    power: "No",
    moving: "No",
    tradeoff: "Can age or degrade; optical performance varies",
  },
  {
    approach: "Radiative film",
    cooling: "Reflects sunlight and emits infrared",
    power: "No",
    moving: "No",
    tradeoff: "Bonded layer can delaminate; added interface",
  },
  {
    approach: `${COMPANY} / ${PRODUCT}`,
    cooling: "Porous alumina grown from aluminum (concept)",
    power: "No operating power",
    moving: "No",
    tradeoff: "Aluminum substrates; literature optics, not yet measured; depends on sky view and convection",
  },
];

const PROGRESS = [
  {
    label: "Built",
    items: [
      "Python heat-balance model",
      "Live simulator with altitude, transient, spectral and uncertainty views",
      "Startup website with product, market, proof and progress pages",
      "Literature benchmark and dated audit log",
    ],
  },
  {
    label: "Benchmarked",
    items: [
      "Model compared with the CSIC ground-test benchmark, with documented definition mismatches",
      "Convection sensitivity shown explicitly in the simulator",
    ],
  },
  {
    label: "Not yet built",
    items: [
      "Physical coupon or prototype",
      "Spectrophotometer / FTIR measurement of the team's own coating",
      "Outdoor or stratospheric test",
      "Manufacturing process",
      "Customer pilot",
      "No team physical test data is published on this site yet",
    ],
  },
  {
    label: "Next",
    items: ["Complete a measured coupon, then run an outdoor comparison before inviting a pilot partner."],
  },
];

export default function Home() {
  return (
    <div className="space-y-16">
      {/* ------------------------------- hero ------------------------------- */}
      <section className="border-b border-zinc-200 pb-14">
        <div className="flex flex-wrap items-center gap-2">
          <Kicker>
            {COMPANY} · {CATEGORY}
          </Kicker>
          <span className="rounded-[3px] border border-zinc-200 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
            Conrad Challenge 2026
          </span>
        </div>

        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-zinc-950 md:text-5xl">
          Passive radiative cooling for electronics
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600">
          {COMPANY} is developing {PRODUCT}, a passive radiative cooling treatment that helps
          electronics enclosures reject heat without fans or operating power. First application:
          high-altitude avionics.
        </p>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-500">
          <Placeholder>The same approach may suit sun-exposed electronics where maintenance, airflow or operating power are constrained.</Placeholder>
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center rounded-md bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
          >
            Partner with us
          </Link>
          <Link
            href="/proof"
            className="inline-flex min-h-11 items-center rounded-md border border-zinc-300 px-5 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-500"
          >
            See the live model
          </Link>
          <span className="text-xs text-zinc-400">
            Model output, not a measurement · assumptions shown with every result
          </span>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-zinc-100 pt-8 md:grid-cols-4">
          <Stat
            label="Operating power for cooling"
            value="0"
            unit="W"
            hint="The cooling path has no fan, pump or compressor"
          />
          <Stat
            label="Added mass"
            value="≈ 17"
            unit="g/m²"
            hint="Net mass gain of the oxide layer; derived from thickness, not measured on a coupon"
          />
          <Stat
            label="Solar absorptance target"
            value="α 0.10"
            hint="Literature target; not yet measured on our coupon"
          />
          <Stat
            label="IR emissivity target"
            value="ε 0.95"
            hint="Literature target in the 8–13 µm window"
          />
        </div>
      </section>

      {/* ----------------------- problem and opportunity ---------------------- */}
      <section className="grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-950">
            The problem
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">
            Electronics generate heat. When they cannot reject it, they can throttle, age faster
            or fail. Today&apos;s fixes add cost and complexity: fans and pumps consume power and
            wear out; air conditioning and liquid cooling add infrastructure; heat sinks need
            airflow; thermoelectric coolers trade electricity for cooling. In thin air or remote
            locations, those options are weaker or unavailable.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-950">
            The opportunity
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">
            Electronics are everywhere: data centres, telecom cabinets, outdoor sensors, IoT
            devices, solar inverters, remote installations and high-altitude aircraft. Each has a
            different cooling problem, but the same constraint: every watt spent on cooling is a
            watt not spent on the application.
          </p>
          <PlaceholderBlock>
            We are keeping market sizing out of this page until the team can publish a traceable source and method.
          </PlaceholderBlock>
        </div>
      </section>

      {/* --------------------------- solution -------------------------------- */}
      <section>
        <SectionTitle
          sub="The concept uses a thin porous alumina layer grown from the aluminum enclosure itself. It is designed to reflect most sunlight and emit strongly in the infrared atmospheric window, so heat can leave the enclosure as radiation."
        >
          The solution
        </SectionTitle>

        <HowItWorks />

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-zinc-200 p-4">
            <p className="font-mono text-xs text-orange-600">01</p>
            <h3 className="mt-1 text-sm font-semibold text-zinc-950">Reflect sunlight</h3>
            <p className="mt-1 text-sm leading-relaxed text-zinc-600">
              The treated surface is designed to absorb little solar energy, so the sun adds less
              heat to the enclosure.
            </p>
          </div>
          <div className="rounded-lg border border-zinc-200 p-4">
            <p className="font-mono text-xs text-orange-600">02</p>
            <h3 className="mt-1 text-sm font-semibold text-zinc-950">Radiate heat</h3>
            <p className="mt-1 text-sm leading-relaxed text-zinc-600">
              The surface emits infrared in the 8–13 µm window, where the atmosphere above is
              relatively transparent. Heat leaves as radiation.
            </p>
          </div>
          <div className="rounded-lg border border-zinc-200 p-4">
            <p className="font-mono text-xs text-orange-600">03</p>
            <h3 className="mt-1 text-sm font-semibold text-zinc-950">Remove the machinery</h3>
            <p className="mt-1 text-sm leading-relaxed text-zinc-600">
              No fan, pump or compressor. The cooling path has no moving parts and uses no
              operating power.
            </p>
          </div>
        </div>

        <div className="mt-4">
          <PlaceholderBlock>
            The near-term offer is a technical pilot: test the treatment on a partner enclosure, measure the optics, and decide whether a coating service or licensed process is the better path.
          </PlaceholderBlock>
        </div>
      </section>

      {/* ----------------------------- why it matters ------------------------ */}
      <section>
        <SectionTitle sub="These are potential applications, not demonstrated markets. The current evidence is strongest for high-altitude avionics.">
          Why it matters
        </SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {USE_CASES.map((useCase) => (
            <article key={useCase.title} className="rounded-lg border border-zinc-200 p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-orange-600">
                {useCase.label}
              </p>
              <h3 className="mt-2 text-sm font-semibold text-zinc-950">{useCase.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{useCase.body}</p>
            </article>
          ))}
        </div>
        <p className="mt-3 text-xs text-zinc-400">
          Benefits for data centres, telecom, IoT, solar inverters and remote areas are
          hypotheses. They need customer discovery and test data before they can be presented as
          results.
        </p>
      </section>

      {/* ------------------------------- proof -------------------------------- */}
      <section>
        <SectionTitle sub="At the default model conditions, the treated surface runs cooler than the untreated and white-reference cases. These are model outputs, not measurements.">
          Proof
        </SectionTitle>

        <div className="overflow-x-auto rounded-lg border border-zinc-200">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50 text-left text-xs uppercase tracking-wider text-zinc-400">
                <th className="px-4 py-2.5 font-medium">Surface</th>
                <th className="px-4 py-2.5 font-medium">Electronics temperature</th>
                <th className="px-4 py-2.5 font-medium">Note</th>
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

        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-500">
          <span>Conditions: 20 km altitude · 20 W electronics load · 5 m/s wind.</span>
          <span className="font-medium text-zinc-700">
            About 30 K cooler than bare aluminum and 8 K cooler than the white reference in this
            scenario.
          </span>
        </div>

        <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50/60 px-4 py-3 text-sm leading-relaxed text-amber-900">
          This is a model result with literature optical properties. Convection is an assumed
          input and the largest lever in the result. The site does not claim measured product
          performance or flight heritage.{" "}
          <Link href="/proof" className="inline-flex min-h-11 items-center font-medium underline underline-offset-2">
            See the full model and limitations
          </Link>
          .
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {SOURCES.map((source) => (
            <a
              key={source.label}
              href={source.url}
              target="_blank"
              rel="noreferrer"
              className="group rounded-lg border border-zinc-200 px-4 py-4 transition-colors hover:border-zinc-400"
            >
              <p className="text-sm font-semibold text-zinc-950 group-hover:text-orange-700">
                {source.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-500">{source.detail}</p>
              <p className="mt-2 inline-flex items-center gap-0.5 font-mono text-[11px] text-zinc-400 group-hover:text-zinc-600">
                Open source
                <ArrowUpRight className="h-3 w-3" aria-hidden />
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* --------------------------- comparison ------------------------------ */}
      <section>
        <SectionTitle sub="A qualitative comparison. The team has not benchmarked every alternative, and this table does not claim measured performance for the STRATOVANE treatment.">
          How it compares
        </SectionTitle>
        <div className="overflow-x-auto rounded-lg border border-zinc-200">
          <table className="w-full min-w-[760px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50 text-left text-xs uppercase tracking-wider text-zinc-400">
                <th className="px-4 py-2.5 font-medium">Approach</th>
                <th className="px-4 py-2.5 font-medium">How it cools</th>
                <th className="px-4 py-2.5 font-medium">Power</th>
                <th className="px-4 py-2.5 font-medium">Moving parts</th>
                <th className="px-4 py-2.5 font-medium">Main trade-off</th>
              </tr>
            </thead>
            <tbody className="text-[13px]">
              {COMPARISON.map((row) => (
                <tr key={row.approach} className="border-b border-zinc-100 last:border-0">
                  <td className="px-4 py-2.5 font-medium text-zinc-800">{row.approach}</td>
                  <td className="px-4 py-2.5 text-zinc-600">{row.cooling}</td>
                  <td className="px-4 py-2.5 text-zinc-600">{row.power}</td>
                  <td className="px-4 py-2.5 text-zinc-600">{row.moving}</td>
                  <td className="px-4 py-2.5 text-zinc-500">{row.tradeoff}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* --------------------------- market and customers -------------------- */}
      <section>
        <SectionTitle sub="Start with the use case the evidence supports, then test adjacent markets. The segments below are potential, not customers yet.">
          Market and customers
        </SectionTitle>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-zinc-200 p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-orange-600">
              Beachhead
            </p>
            <h3 className="mt-2 text-base font-semibold text-zinc-950">High-altitude avionics</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              The model is built around a stratospheric avionics enclosure: thin air, high solar
              load and a documented overheating problem in the literature. This is the clearest
              near-term use case for a pilot.
            </p>
            <p className="mt-3 text-xs text-zinc-500">
              Customer profile: First customer profile: an avionics or enclosure team that already owns a high-altitude thermal problem and can provide a representative test article.
            </p>
          </div>
          <div className="rounded-lg border border-zinc-200 p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-orange-600">
              Business model
            </p>
            <h3 className="mt-2 text-base font-semibold text-zinc-950">How the company earns</h3>
            <PlaceholderBlock>
              The business model is intentionally staged: paid technical pilots first, followed by a coating partnership or process license once durability and repeatability are proven.
            </PlaceholderBlock>
            <p className="mt-3 text-xs text-zinc-500">
              Do not add market-size or revenue numbers until the team has a source.
            </p>
          </div>
        </div>
        <p className="mt-3 text-sm text-zinc-500">
          <Link href="/markets" className="inline-flex min-h-11 items-center font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-2 hover:decoration-orange-600">
            See the market and business-model detail
          </Link>
          .
        </p>
      </section>

      {/* ----------------------------- progress ------------------------------ */}
      <section>
        <SectionTitle sub="A clear separation between what exists, what has been simulated and what is still a plan.">
          Progress and roadmap
        </SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRESS.map((group) => (
            <div key={group.label} className="rounded-lg border border-zinc-200 p-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-950">
                {group.label}
              </h3>
              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-zinc-600">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-1.5">
                    <span aria-hidden className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-orange-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-zinc-500">
          <Link href="/progress" className="inline-flex min-h-11 items-center font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-2 hover:decoration-orange-600">
            See the full progress log
          </Link>
          .
        </p>
      </section>

      {/* ------------------------------- team -------------------------------- */}
      <section className="grid gap-6 rounded-lg border border-zinc-200 p-6 md:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-950">
            The team
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">
            {COMPANY} is built by a small student team and a physics mentor. The team has published
            its model, assumptions and corrections in the open, including the places where the
            model does not match the literature.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">
            The roster, mentor and the scientific work the project builds on are on the team page.
          </p>
        </div>
        <div className="flex flex-col justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
              Mentor
            </p>
            <p className="mt-1 text-sm font-semibold text-zinc-950">Dr Rani Nasrin</p>
            <p className="text-xs text-zinc-500">
              PhD in Plasma Physics · Head of the Physics Department, Dhaka Residential Model
              College
            </p>
          </div>
          <Link
            href="/team"
            className="inline-flex min-h-11 w-fit items-center rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-500"
          >
            Meet the team
          </Link>
        </div>
      </section>

      {/* ------------------------------ contact ------------------------------ */}
      <section className="rounded-lg bg-zinc-950 px-6 py-8 text-white">
        <div className="grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-center">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-orange-400">
              Work with us
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">
              Pilot, partner or invest in passive cooling.
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-300">
              We are looking for enclosure manufacturers, avionics and telecom operators, and
              investors who can help us move from a benchmarked model to a measured prototype.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center rounded-md bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-100"
            >
              Start a conversation
            </Link>
            <Link
              href="/proof"
              className="inline-flex min-h-11 items-center rounded-md border border-zinc-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-zinc-500"
            >
              Review the model
            </Link>
          </div>
        </div>
      </section>

      {/* --------------------------- key limitations ------------------------- */}
      <section className="border-t border-zinc-200 pt-8">
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
          What this site does not claim
        </h2>
        <ul className="mt-3 grid gap-2 text-sm leading-relaxed text-zinc-600 md:grid-cols-2">
          {MODEL_LIMITATIONS.slice(0, 4).map((limitation) => (
            <li key={limitation} className="flex gap-2">
              <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
              <span>{limitation}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-zinc-500">
          <Link href="/proof" className="inline-flex min-h-11 items-center font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-2 hover:decoration-orange-600">
            Read all limitations
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
