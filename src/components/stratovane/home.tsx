import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import HowItWorks from "./how-it-works";
import ThermalField from "./thermal-field";
import { Kicker, SectionTitle } from "./ui";
import { CATEGORY, COMPANY, PRODUCT } from "@/lib/brand";
import { SOURCES } from "@/lib/sources";
import { MODEL_LIMITATIONS } from "@/lib/model-limitations";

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

const USE_CASES = [
  {
    title: "High-altitude avionics",
    label: "Flagship use case",
    body: "Thin air, high solar load and difficult maintenance access make thermal control hard. This is the use case the current model is built around.",
    featured: true,
  },
  {
    title: "Telecom and outdoor cabinets",
    label: "Potential application",
    body: "Outdoor enclosures face sun, heat and remote maintenance. Passive cooling could reduce cooling power and service visits, but this is not yet demonstrated.",
    featured: false,
  },
  {
    title: "Data centres",
    label: "Potential application",
    body: "Cooling is a major operating cost. A passive surface treatment could complement existing cooling, but data-centre performance has not been tested.",
    featured: false,
  },
  {
    title: "IoT and remote sensors",
    label: "Potential application",
    body: "Remote devices may have no reliable power and infrequent maintenance. Passive heat rejection is attractive where fans and pumps are impractical.",
    featured: false,
  },
  {
    title: "Solar inverters",
    label: "Potential application",
    body: "Outdoor power electronics run hot in direct sun. Passive cooling could help, but the operating profile and durability requirements still need testing.",
    featured: false,
  },
  {
    title: "Aerospace and space electronics",
    label: "Potential application",
    body: "High-altitude and space platforms have limited convection and tight mass budgets. This is a long-term fit, not a demonstrated market for the team yet.",
    featured: false,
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
    ],
  },
  {
    label: "Next",
    items: ["Complete a measured coupon, then run an outdoor comparison before inviting a pilot partner."],
  },
];

export default function Home() {
  return (
    <>
      {/* ------------------------------- hero ------------------------------- */}
      <section className="hero">
        <div className="hero-visual">
          <ThermalField />
        </div>
        <div className="shell">
          <div className="hero-content">
            <div className="eyebrow eyebrow-light">
              <span className="eyebrow-marker" aria-hidden />
              <span>
                {COMPANY} · {CATEGORY}
              </span>
            </div>
            <h1>Passive radiative cooling for electronics.</h1>
            <p className="hero-lede">
              {COMPANY} is developing {PRODUCT}, a passive radiative cooling treatment that helps
              electronics enclosures reject heat without fans or operating power. First
              application: high-altitude avionics.
            </p>
            <div className="hero-actions">
              <Link href="/contact" className="button button-amber">
                Partner with us <ArrowUpRight size={16} aria-hidden />
              </Link>
              <Link href="/proof" className="button button-ghost-light">
                See the live model <ArrowUpRight size={16} aria-hidden />
              </Link>
            </div>
            <p className="hero-note">Model output, not a measurement · assumptions shown with every result</p>

            <div className="hero-specs">
              <div className="hero-spec">
                <span className="hero-spec-label">Operating power for cooling</span>
                <span className="hero-spec-value">
                  0 <span>W</span>
                </span>
                <span className="hero-spec-hint">No fan, pump or compressor in the cooling path</span>
              </div>
              <div className="hero-spec">
                <span className="hero-spec-label">Added mass</span>
                <span className="hero-spec-value">
                  ≈17 <span>g/m²</span>
                </span>
                <span className="hero-spec-hint">Derived from oxide thickness, not measured on a coupon</span>
              </div>
              <div className="hero-spec">
                <span className="hero-spec-label">Solar absorptance target</span>
                <span className="hero-spec-value">
                  α <span>0.10</span>
                </span>
                <span className="hero-spec-hint">Literature target; not yet measured</span>
              </div>
              <div className="hero-spec">
                <span className="hero-spec-label">IR emissivity target</span>
                <span className="hero-spec-value">
                  ε <span>0.95</span>
                </span>
                <span className="hero-spec-hint">Literature target in the 8–13 µm window</span>
              </div>
            </div>
          </div>
        </div>
        <div className="shell hero-caption">
          <span className="mono">01 / 04</span>
          <span>Stratospheric avionics · 20 km default case</span>
        </div>
      </section>

      {/* --------------------------- default result -------------------------- */}
      <div className="shell result-teaser">
        <div className="result-teaser-copy">
          <Kicker>The default case</Kicker>
          <h2>Model result, not a measurement.</h2>
          <p>
            At 20 km, 20 W electronics load and 5 m/s assumed wind, the treated surface runs cooler
            than the untreated and white-reference cases.
          </p>
          <Link href="/proof" className="text-link">
            Interrogate the model <ArrowUpRight size={15} aria-hidden />
          </Link>
        </div>
        <div className="result-teaser-rows">
          {DEFAULT_RESULTS.map((row) => (
            <div className="result-row" key={row.surface}>
              <span className="result-surface">{row.surface}</span>
              <span className={row.cool ? "result-temp cool" : "result-temp"}>{row.temperature}</span>
              <span className="result-note">{row.note}</span>
            </div>
          ))}
        </div>
        <div className="result-foot">
          <p>
            Conditions: 20 km altitude · 20 W electronics load · 5 m/s wind · clear sky ·
            literature optical properties.
          </p>
          <p className="mono">MODEL v1.0.0</p>
        </div>
      </div>

      {/* ----------------------- problem and opportunity ---------------------- */}
      <section className="section">
        <div className="shell">
          <div className="split">
            <div>
              <Kicker>The problem</Kicker>
              <p className="lede mt-6">
                Electronics generate heat. When they cannot reject it, they throttle, age faster or
                fail.
              </p>
            </div>
            <div className="body-copy">
              <p>
                Today&apos;s fixes add cost and complexity: fans and pumps consume power and wear
                out; air conditioning and liquid cooling add infrastructure; heat sinks need
                airflow; thermoelectric coolers trade electricity for cooling. In thin air or remote
                locations, those options are weaker or unavailable.
              </p>
              <p>
                Electronics are everywhere: data centres, telecom cabinets, outdoor sensors, IoT
                devices, solar inverters, remote installations and high-altitude aircraft. Each has
                a different cooling problem, but the same constraint: every watt spent on cooling is
                a watt not spent on the application.
              </p>
            </div>
          </div>

          <div className="lede-block mt-16">
            <div>
              <Kicker>The opportunity</Kicker>
              <p className="lede mt-5">
                A surface that rejects heat as radiation, with no added machinery.
              </p>
            </div>
            <div className="body-copy">
              <p>
                If an aluminum enclosure can reflect most sunlight and emit strongly in the infrared
                atmospheric window, it can shed heat to the sky instead of relying only on the air
                around it. That is the mechanism {PRODUCT} is designed around.
              </p>
              <p>
                The current evidence is strongest for high-altitude avionics. Adjacent applications
                remain hypotheses until they are tested with customers and measurements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------- solution -------------------------------- */}
      <section className="section section-green">
        <div className="shell">
          <SectionTitle
            eyebrow="The solution"
            sub="A thin porous alumina layer is grown from the aluminum enclosure itself. It is designed to reflect most sunlight and emit strongly in the infrared atmospheric window, so heat can leave the enclosure as radiation."
            action="See the product"
            actionHref="/product"
          >
            The enclosure becomes the cooling surface.
          </SectionTitle>

          <div className="mb-10">
            <HowItWorks />
          </div>

          <div className="principle-grid">
            <div className="principle-card">
              <span className="principle-num">01</span>
              <h3>Reflect sunlight</h3>
              <p>
                The treated surface is designed to absorb little solar energy, so the sun adds less
                heat to the enclosure.
              </p>
            </div>
            <div className="principle-card">
              <span className="principle-num">02</span>
              <h3>Radiate heat</h3>
              <p>
                The surface emits infrared in the 8–13 µm window, where the atmosphere above is
                relatively transparent. Heat leaves as radiation.
              </p>
            </div>
            <div className="principle-card">
              <span className="principle-num">03</span>
              <h3>Remove the machinery</h3>
              <p>
                No fan, pump or compressor. The cooling path has no moving parts and uses no
                operating power.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------- applications -------------------------- */}
      <section className="section">
        <div className="shell">
          <SectionTitle
            eyebrow="Where it could matter"
            sub="These are potential applications, not demonstrated markets. The current evidence is strongest for high-altitude avionics."
            action="Market detail"
            actionHref="/markets"
          >
            Start with the use case the evidence supports.
          </SectionTitle>

          <div className="application-grid">
            {USE_CASES.map((useCase, index) => (
              <article
                key={useCase.title}
                className={useCase.featured ? "application-card featured" : "application-card"}
              >
                <span className="application-index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{useCase.title}</h3>
                <p>{useCase.body}</p>
                <span className="application-tag">{useCase.label}</span>
                <ArrowUpRight className="application-arrow" size={18} aria-hidden />
              </article>
            ))}
          </div>
          <p className="note mt-4">
            Benefits for data centres, telecom, IoT, solar inverters and remote areas are
            hypotheses. They need customer discovery and test data before they can be presented as
            results.
          </p>
        </div>
      </section>

      {/* ------------------------------ metrics ------------------------------ */}
      <section className="metrics-band">
        <div className="shell metrics-grid">
          <div>
            <strong>0<span> W</span></strong>
            <span>Operating power in the cooling path</span>
          </div>
          <div>
            <strong>≈30<span> K</span></strong>
            <span>Cooler than bare aluminum in the default model case</span>
          </div>
          <div>
            <strong>≈8<span> K</span></strong>
            <span>Cooler than the white reference in the default case</span>
          </div>
          <div>
            <strong>20<span> km</span></strong>
            <span>Default altitude for the avionics scenario</span>
          </div>
        </div>
      </section>

      {/* ------------------------------- proof -------------------------------- */}
      <section className="section">
        <div className="shell">
          <SectionTitle
            eyebrow="Proof"
            sub="At the default model conditions, the treated surface runs cooler than the untreated and white-reference cases. These are model outputs, not measurements."
            action="Full model and limitations"
            actionHref="/proof"
          >
            Proof, with the assumptions attached.
          </SectionTitle>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Surface</th>
                  <th>Electronics temperature</th>
                  <th>Note</th>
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

          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
            <p className="note">
              Conditions: 20 km altitude · 20 W electronics load · 5 m/s wind.
            </p>
            <p className="note" style={{ color: "var(--ink)", fontWeight: 500 }}>
              About 30 K cooler than bare aluminum and 8 K cooler than the white reference in this
              scenario.
            </p>
          </div>

          <div className="caveat mt-6">
            <strong>Read this before the numbers.</strong> This is a model result with literature
            optical properties. Convection is an assumed input and the largest lever in the result.
            The site does not claim measured product performance or flight heritage.{" "}
            <Link href="/proof" className="text-link" style={{ display: "inline-flex", verticalAlign: "baseline" }}>
              See the full model and limitations
            </Link>
            .
          </div>

          <div className="source-grid mt-8">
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
        </div>
      </section>

      {/* --------------------------- comparison ------------------------------ */}
      <section className="section section-paper">
        <div className="shell">
          <SectionTitle
            eyebrow="How it compares"
            sub="A qualitative comparison. The team has not benchmarked every alternative, and this table does not claim measured performance for the STRATOVANE treatment."
          >
            Different approaches, different trade-offs.
          </SectionTitle>

          <div className="table-wrap">
            <table className="data-table" style={{ minWidth: 820 }}>
              <thead>
                <tr>
                  <th>Approach</th>
                  <th>How it cools</th>
                  <th>Power</th>
                  <th>Moving parts</th>
                  <th>Main trade-off</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row) => (
                  <tr key={row.approach}>
                    <td className="cell-strong">{row.approach}</td>
                    <td>{row.cooling}</td>
                    <td>{row.power}</td>
                    <td>{row.moving}</td>
                    <td className="cell-note">{row.tradeoff}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* --------------------------- market and beachhead -------------------- */}
      <section className="section">
        <div className="shell">
          <SectionTitle
            eyebrow="Market and beachhead"
            sub="Start where the physics and the customer problem line up. The current evidence is strongest for high-altitude avionics."
            action="See the market detail"
            actionHref="/markets"
          >
            One beachhead, stated plainly.
          </SectionTitle>

          <div className="split">
            <div className="panel" style={{ padding: 30 }}>
              <span className="chip">Beachhead</span>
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
              <Link href="/markets" className="panel-link mt-6">
                Adjacent segments and competition <ArrowUpRight size={14} aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------- progress ------------------------------ */}
      <section className="section section-paper">
        <div className="shell">
          <SectionTitle
            eyebrow="Progress"
            sub="A clear separation between what exists, what has been simulated and what is still a plan."
            action="Full progress log"
            actionHref="/progress"
          >
            Work in the open.
          </SectionTitle>

          <div className="grid gap-1 border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
            {PROGRESS.map((group) => (
              <div key={group.label} className="bg-white p-5">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)]">
                  {group.label}
                </h3>
                <ul className="bullet-list mt-3">
                  {group.items.map((item) => (
                    <li key={item} className="text-[13px]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------- team -------------------------------- */}
      <section className="section">
        <div className="shell">
          <div className="team-split">
            <div className="team-copy">
              <Kicker>The team</Kicker>
              <h2 className="mt-4">A small student team, working in the open.</h2>
              <p className="body-copy">
                {COMPANY} is built by a small student team and a physics mentor. The team has
                published its model, assumptions and corrections in the open, including the places
                where the model does not match the literature.
              </p>
              <p className="body-copy mt-3">
                The roster, mentor and the scientific work the project builds on are on the team
                page.
              </p>
              <Link href="/team" className="button button-quiet mt-6">
                Meet the team <ArrowUpRight size={15} aria-hidden />
              </Link>
            </div>
            <div className="team-aside">
              <div>
                <h3>Mentor</h3>
                <p className="mt-2 text-base font-semibold text-[var(--ink)]">Dr Rani Nasrin</p>
                <p>
                  PhD in Plasma Physics · Head of the Physics Department, Dhaka Residential Model
                  College
                </p>
              </div>
              <div>
                <h3>Scientific anchors</h3>
                <p>
                  CSIC 2024 · DLR 2022 · Beihang 2023. The model is benchmarked against published
                  work, not validated against the team&apos;s own coating.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------ contact ------------------------------ */}
      <section className="cta-band">
        <div className="shell cta-inner">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-marker" aria-hidden />
              <span>Work with us</span>
            </div>
            <h2>Pilot, partner or invest in passive cooling.</h2>
            <p>
              We are looking for enclosure manufacturers, avionics and telecom operators, and
              investors who can help us move from a benchmarked model to a measured prototype.
            </p>
            <div className="cta-actions">
              <Link href="/contact" className="button button-amber">
                Start a conversation <ArrowUpRight size={16} aria-hidden />
              </Link>
              <Link href="/proof" className="button button-ghost-light">
                Review the model <ArrowUpRight size={16} aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------- limitations ----------------------------- */}
      <section className="section-tight">
        <div className="shell limitations">
          <h2>What this site does not claim</h2>
          <ul>
            {MODEL_LIMITATIONS.slice(0, 4).map((limitation) => (
              <li key={limitation}>{limitation}</li>
            ))}
          </ul>
          <Link href="/proof" className="text-link mt-6">
            Read all limitations <ArrowUpRight size={15} aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
