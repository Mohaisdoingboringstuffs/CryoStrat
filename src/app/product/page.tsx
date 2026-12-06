import type { Metadata } from "next";
import Link from "next/link";
import { Kicker, PlaceholderBlock, SectionTitle } from "@/components/stratovane/ui";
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
  {
    q: "What is the product you sell?",
    a: "The first offer is a technical pilot: a treated partner enclosure, measured in a controlled test, with the resulting process documented before any broader product claim.",
  },
];

export default function ProductPage() {
  return (
    <div className="space-y-14">
      <section>
        <Kicker>Product and technology</Kicker>
        <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-zinc-950 md:text-4xl">
          A passive radiative cooling treatment for aluminum electronics enclosures.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600">
          {COMPANY} is developing {PRODUCT}: a surface treatment that is designed to reflect most
          sunlight and radiate heat through the infrared atmospheric window. The enclosure itself
          becomes the cooling surface, with no fan, pump or compressor in the cooling path.
        </p>
        <div className="mt-5 rounded-md border-l-2 border-orange-500 bg-orange-50/70 px-4 py-3 text-sm leading-relaxed text-orange-950">The first version is not a finished commercial product. It is a measured pilot on an aluminum enclosure, designed to establish optical performance, durability and a repeatable process.</div>
      </section>

      <section>
        <SectionTitle sub="A schematic, not a to-scale engineering drawing. The optical values below are literature targets until the team publishes measured data.">
          How it works
        </SectionTitle>
        <HowItWorks />
      </section>

      <section>
        <SectionTitle sub="Every row is labelled by evidence status. Literature targets are not measurements, and design intent is not a test result.">
          What the treatment is designed to do
        </SectionTitle>
        <div className="overflow-x-auto rounded-lg border border-zinc-200">
          <table className="w-full min-w-[760px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50 text-left text-xs uppercase tracking-wider text-zinc-400">
                <th className="px-4 py-2.5 font-medium">Property</th>
                <th className="px-4 py-2.5 font-medium">Value</th>
                <th className="px-4 py-2.5 font-medium">Status</th>
                <th className="px-4 py-2.5 font-medium">Note</th>
              </tr>
            </thead>
            <tbody className="text-[13px]">
              {SPECS.map((spec) => (
                <tr key={spec.label} className="border-b border-zinc-100 last:border-0">
                  <td className="px-4 py-2.5 font-medium text-zinc-800">{spec.label}</td>
                  <td className="px-4 py-2.5 font-mono text-zinc-700">{spec.value}</td>
                  <td className="px-4 py-2.5">
                    <span className="rounded-sm bg-zinc-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-600">
                      {spec.status}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-zinc-500">{spec.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-5">
          <h2 className="text-sm font-semibold text-emerald-950">What the team has actually built</h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-emerald-900/80">
            <li>A Python heat-balance model with a public simulator.</li>
            <li>A literature benchmark against the CSIC ground-test case, with definition mismatches documented rather than tuned away.</li>
            <li>An open audit log of corrections and assumptions.</li>
            <li>A qualitative comparison with heat sinks, fans, thermoelectric coolers, liquid cooling, white paint and radiative films.</li>
          </ul>
        </div>
        <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-5">
          <h2 className="text-sm font-semibold text-amber-950">What is still missing</h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-amber-900/80">
            <li>A physical team coupon or enclosure prototype.</li>
            <li>Measured solar absorptance or infrared emissivity of the team&apos;s own coating.</li>
            <li>Outdoor, altitude or flight performance.</li>
            <li>Durability, manufacturing yield or cost at scale.</li>
            <li>A customer pilot.</li>
          </ul>
        </div>
      </section>

      <section>
        <SectionTitle sub="The answers below are deliberately conservative. They describe what is known today, not what the team hopes to prove later.">
          Questions judges and customers ask
        </SectionTitle>
        <div className="divide-y divide-zinc-200 rounded-lg border border-zinc-200">
          {FAQ.map((item) => (
            <details key={item.q} className="group px-5 py-4">
              <summary className="cursor-pointer list-none text-sm font-medium text-zinc-900">
                <span className="mr-2 text-orange-600">+</span>
                {item.q}
              </summary>
              <p className="mt-2 pl-5 text-sm leading-relaxed text-zinc-600">{item.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-3 text-sm text-zinc-500">
          <Link
            href="/proof#glossary"
            className="inline-flex min-h-11 items-center font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-2 hover:decoration-orange-600"
          >
            Read the technical glossary
          </Link>
          .
        </p>
      </section>

      <section>
        <SectionTitle sub="The primary scientific sources used on this site.">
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
      </section>

      <section className="rounded-lg bg-zinc-950 px-6 py-8 text-white">
        <h2 className="text-2xl font-semibold tracking-tight">Interested in a pilot?</h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-300">
          We are looking for enclosure manufacturers and operators who can help us move from a
          benchmarked model to a measured prototype.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center rounded-md bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-100"
          >
            Talk to the team
          </Link>
          <Link
            href="/proof"
            className="inline-flex min-h-11 items-center rounded-md border border-zinc-700 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-zinc-500"
          >
            Review the model
          </Link>
        </div>
      </section>
    </div>
  );
}
