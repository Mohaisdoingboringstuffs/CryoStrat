import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { Kicker, SectionTitle } from "@/components/stratovane/ui";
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
    <div className="page-shell">
      <div className="shell stack-sections">
        <section className="page-hero">
          <div>
            <Kicker>Contact</Kicker>
            <h1>Talk to the team behind {PRODUCT}.</h1>
            <div className="page-meta">Pilot · technical review · support</div>
          </div>
          <p>
            {COMPANY} is looking for a small number of design partners, technical reviewers and
            supporters. The most useful first message is specific: what the enclosure is, where it
            operates, and what temperature problem you are trying to solve.
          </p>
        </section>

        <section>
          <div className="contact-direct">
            <a href={`mailto:${CONTACT_EMAIL}`}>
              <Mail className="contact-icon h-5 w-5" aria-hidden />
              <span className="min-w-0">
                <span className="contact-label">Email</span>
                <span className="contact-value">{CONTACT_EMAIL}</span>
              </span>
            </a>
            <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}>
              <Phone className="contact-icon h-5 w-5" aria-hidden />
              <span className="min-w-0">
                <span className="contact-label">Phone</span>
                <span className="contact-value">{CONTACT_PHONE}</span>
              </span>
            </a>
          </div>
        </section>

        <section>
          <SectionTitle
            eyebrow="Start here"
            sub="Pick the closest subject. If none fits, send a short message anyway and say what you are working on."
          >
            What are you contacting us about?
          </SectionTitle>
          <div className="contact-grid">
            {INQUIRIES.map((item) => (
              <a key={item.title} href={mailto(item.subject)} className="contact-card">
                <div className="flex items-start justify-between gap-3">
                  <h2>{item.title}</h2>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--line-strong)]" aria-hidden />
                </div>
                <p>{item.body}</p>
                <span className="contact-arrow">
                  <span className="mono text-[10px] uppercase tracking-[0.12em]">
                    Open email draft
                  </span>
                </span>
              </a>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle
            eyebrow="First message"
            sub="A useful first message does not need to be polished. These details make the technical conversation faster."
          >
            What to include.
          </SectionTitle>
          <div className="card-grid-2">
            <div className="panel" style={{ padding: 28 }}>
              <ul className="bullet-list">
                <li>What the enclosure or device is, and roughly how big it is.</li>
                <li>Where it operates: altitude, climate, indoor or outdoor.</li>
                <li>The heat load and the temperature limit you are trying to hold.</li>
                <li>What you have already tried, and why it is not sufficient.</li>
                <li>Whether you can share test data or a physical sample.</li>
                <li>What a useful next step would look like for you.</li>
              </ul>
            </div>
            <div className="panel" style={{ padding: 28 }}>
              <h3>Before you write</h3>
              <p className="mt-3">
                The model, its assumptions and its known limitations are public. Read them before you
                write; it will make the conversation faster.
              </p>
              <Link href="/proof" className="panel-link mt-5">
                Review the model and limitations <ArrowUpRight size={14} aria-hidden />
              </Link>
            </div>
          </div>
        </section>

        <section className="inline-cta">
          <div>
            <h2>Prefer to review first?</h2>
            <p>
              Start with the live simulator, the benchmark and the full list of limitations. Then
              send the question that remains.
            </p>
          </div>
          <div className="cta-actions">
            <Link href="/proof" className="button button-amber">
              Open the live model <ArrowUpRight size={16} aria-hidden />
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
