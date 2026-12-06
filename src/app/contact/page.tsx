import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { Kicker, PlaceholderBlock, SectionTitle } from "@/components/stratovane/ui";
import { COMPANY, CONTACT_EMAIL, CONTACT_PHONE, PRODUCT } from "@/lib/brand";

export const metadata: Metadata = {
  title: `Contact · ${COMPANY}`,
  description:
    "Contact Cryostat Inc. about pilot projects, technical review, investment or the STRATOVANE passive cooling concept.",
};

const INQUIRIES = [
  {
    title: "Pilot or design partner",
    body: "You have an enclosure, an operating profile and a test site. We want to understand the thermal problem before proposing anything.",
    subject: "Pilot or design partner inquiry",
  },
  {
    title: "Technical review",
    body: "You work on heat transfer, radiative cooling, avionics or materials and want to challenge the model or the assumptions.",
    subject: "Technical review of the STRATOVANE model",
  },
  {
    title: "Investment or support",
    body: "You can help the team move from a model to a measured prototype, or you can offer lab, test or manufacturing access.",
    subject: "Investment or support inquiry",
  },
  {
    title: "Judging, press or education",
    body: "You are reviewing the project for a competition, writing about it, or want to use it as a teaching example.",
    subject: "Judging, press or education inquiry",
  },
];

function mailto(subject: string) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}

export default function ContactPage() {
  return (
    <div className="space-y-14">
      <section>
        <Kicker>Contact</Kicker>
        <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-zinc-950 md:text-4xl">
          Talk to the team behind {PRODUCT}.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600">
          {COMPANY} is looking for a small number of design partners, technical reviewers and
          supporters. The most useful first message is specific: what the enclosure is, where it
          operates, and what temperature problem you are trying to solve.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="flex items-center gap-3 rounded-lg border border-zinc-200 px-4 py-3 transition-colors hover:border-zinc-400"
          >
            <Mail className="h-4 w-4 text-orange-600" aria-hidden />
            <span className="min-w-0">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
                Email
              </span>
              <span className="block truncate text-sm font-medium text-zinc-900">{CONTACT_EMAIL}</span>
            </span>
          </a>
          <a
            href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}
            className="flex items-center gap-3 rounded-lg border border-zinc-200 px-4 py-3 transition-colors hover:border-zinc-400"
          >
            <Phone className="h-4 w-4 text-orange-600" aria-hidden />
            <span className="min-w-0">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
                Phone
              </span>
              <span className="block truncate text-sm font-medium text-zinc-900">{CONTACT_PHONE}</span>
            </span>
          </a>
        </div>
      </section>

      <section>
        <SectionTitle sub="Pick the closest subject. If none fits, send a short message anyway and say what you are working on.">
          What are you contacting us about?
        </SectionTitle>
        <div className="grid gap-4 md:grid-cols-2">
          {INQUIRIES.map((item) => (
            <a
              key={item.title}
              href={mailto(item.subject)}
              className="group rounded-lg border border-zinc-200 p-5 transition-colors hover:border-zinc-400"
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-sm font-semibold text-zinc-950 group-hover:text-orange-700">
                  {item.title}
                </h2>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-300 group-hover:text-orange-600" aria-hidden />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{item.body}</p>
            </a>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle sub="The team is based in Bangladesh and works in English. These details are still being formalised.">
          Company details
        </SectionTitle>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-zinc-200 p-5">
            <h2 className="text-sm font-semibold text-zinc-950">Registered entity</h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              Cryostat Inc. is currently presented as a student-led project. Legal entity details
              will be published when incorporation is complete.
            </p>
          </div>
          <div className="rounded-lg border border-zinc-200 p-5">
            <h2 className="text-sm font-semibold text-zinc-950">Address and response time</h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              The team works from Bangladesh. Email is the best first contact; thoughtful
              technical messages usually receive a reply within a few working days.
            </p>
          </div>
        </div>
        <div className="mt-4">
          <PlaceholderBlock>
            For now, email keeps the conversation direct and avoids collecting more information
            than a first technical discussion needs.
          </PlaceholderBlock>
        </div>
      </section>

      <section className="rounded-lg border border-zinc-200 p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-950">
          What to include in a first message
        </h2>
        <ul className="mt-3 grid gap-2 text-sm leading-relaxed text-zinc-600 md:grid-cols-2">
          <li>What the enclosure or device is, and roughly how big it is.</li>
          <li>Where it operates: altitude, climate, indoor or outdoor.</li>
          <li>The heat load and the temperature limit you are trying to hold.</li>
          <li>What you have already tried, and why it is not sufficient.</li>
          <li>Whether you can share test data or a physical sample.</li>
          <li>What a useful next step would look like for you.</li>
        </ul>
      </section>

      <section className="rounded-lg bg-zinc-950 px-6 py-8 text-white">
        <h2 className="text-2xl font-semibold tracking-tight">Prefer to review first?</h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-300">
          The model, its assumptions and its known limitations are public. Read them before you
          write; it will make the conversation faster.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/proof"
            className="inline-flex min-h-11 items-center rounded-md bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-100"
          >
            Review the model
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
