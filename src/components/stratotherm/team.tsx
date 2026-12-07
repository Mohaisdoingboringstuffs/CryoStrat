import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { TeamData } from "@/lib/strato-api";
import { COMPANY, PRODUCT } from "@/lib/brand";
import { Kicker, SectionTitle } from "./ui";

/**
 * Static team page. The roster is imported at build time from
 * mini-services/physics-service/data/team.json, so this page does not depend
 * on the Flask service being online.
 */
export default function Team({ data }: { data: TeamData }) {
  return (
    <div className="page-shell">
      <div className="shell stack-sections">
        <section className="page-hero">
          <div>
            <Kicker>Company and team</Kicker>
            <h1>Who is building {PRODUCT}.</h1>
          </div>
          <p>
            {COMPANY} is a small student team building {PRODUCT}. The roster, mentor and scientific
            anchors are listed below.
          </p>
        </section>

        <section>
          <div className="team-split">
            <div className="team-copy">
              <h2>Why this team</h2>
              <p className="body-copy">
                The team combines a physics mentor with student work on the heat-balance model, site
                and documentation. The project has been run in the open: assumptions, corrections
                and unresolved mismatches are published rather than hidden.
              </p>
              <p className="body-copy mt-3">
                The project began with a simple engineering question: can an enclosure reject more
                heat without adding another powered system? The team is keeping the answer public
                while the model moves toward a measured prototype.
              </p>
            </div>
            <div className="team-aside">
              <div>
                <h3>Mission</h3>
                <p>
                  Build a measured, repairable cooling treatment for electronics that cannot depend
                  on fans or pumps.
                </p>
              </div>
              <div>
                <h3>Vision</h3>
                <p>
                  Turn a literature result into a practical enclosure technology, one testable step
                  at a time.
                </p>
              </div>
              <div>
                <h3>Values</h3>
                <p>
                  Be precise about evidence, open about uncertainty, and useful to the engineers who
                  test the idea.
                </p>
              </div>
            </div>
          </div>
        </section>

        {data.mentor && (
          <section aria-label="Mentor">
            <SectionTitle eyebrow="Mentor">The person who keeps the physics honest.</SectionTitle>
            <div className="flex flex-col gap-5 border border-[var(--green)] bg-white p-6 sm:flex-row sm:items-center">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center bg-[var(--green)] font-mono text-lg font-semibold text-white">
                {data.mentor.initials || "??"}
              </span>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold text-[var(--ink)]">{data.mentor.name}</h3>
                <p className="mt-1 text-[13px] font-medium text-[var(--amber-deep)]">
                  {data.mentor.role}
                </p>
                {data.mentor.detail && (
                  <p className="mt-2 text-[13px] leading-relaxed text-[var(--muted-ink)]">
                    {data.mentor.detail}
                  </p>
                )}
              </div>
            </div>
          </section>
        )}

        <section aria-label="Team members">
          <SectionTitle
            eyebrow="Members"
            sub="The students responsible for the model, the site and the documentation."
          >
            The roster.
          </SectionTitle>
          <div className="team-grid">
            {data.members.map((m) => (
              <article key={m.id} className="flex flex-col bg-white p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[var(--green-soft)] font-mono text-sm font-semibold text-[var(--green)]">
                    {m.initials || "??"}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold leading-snug text-[var(--ink)]">
                      {m.name}
                    </h3>
                    <p className="text-[11px] text-[var(--muted-ink)]">{m.role}</p>
                  </div>
                </div>
                {(m.grade || m.school) && (
                  <dl className="mt-4 space-y-1 border-t border-[var(--line)] pt-3 text-[11px]">
                    {m.grade && (
                      <div className="flex gap-1.5">
                        <dt className="shrink-0 font-semibold uppercase tracking-[0.1em] text-[var(--muted-ink)]">
                          Grade
                        </dt>
                        <dd className="text-[var(--ink)]">{m.grade}</dd>
                      </div>
                    )}
                    {m.school && (
                      <div className="flex gap-1.5">
                        <dt className="shrink-0 font-semibold uppercase tracking-[0.1em] text-[var(--muted-ink)]">
                          School
                        </dt>
                        <dd className="text-[var(--ink)]">{m.school}</dd>
                      </div>
                    )}
                  </dl>
                )}
                {m.focus && (
                  <p className="mt-3 text-[13px] leading-relaxed text-[var(--muted-ink)]">
                    {m.focus}
                  </p>
                )}
                {m.links.length > 0 && (
                  <div className="mt-auto flex flex-wrap gap-2 pt-4">
                    {m.links.map((l, i) => (
                      <a
                        key={i}
                        href={l.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center gap-1 border border-[var(--line)] px-2.5 text-[11px] text-[var(--muted-ink)] transition-colors hover:border-[var(--green)] hover:text-[var(--green)]"
                      >
                        {l.label ?? l.url}
                        <ArrowUpRight className="h-3 w-3" aria-hidden />
                      </a>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle
            eyebrow="Scientific anchors"
            sub="The project does not claim to have invented radiative cooling. It applies a documented materials result to an enclosure problem the literature shows is real."
          >
            What this project stands on.
          </SectionTitle>
          <ol className="border border-[var(--line)]">
            {data.anchors.map((a, i) => (
              <li
                key={a.url}
                className="flex gap-4 border-b border-[var(--line)] px-5 py-4 last:border-b-0"
              >
                <span className="mono text-[11px] text-[var(--line-strong)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <a
                      href={a.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[13px] font-medium text-[var(--ink)] underline decoration-[var(--line-strong)] underline-offset-4 hover:decoration-[var(--amber-deep)]"
                    >
                      {a.label}
                    </a>
                    {a.pdf && (
                      <a
                        href={a.pdf}
                        target="_blank"
                        rel="noreferrer"
                        className="mono text-[10px] uppercase tracking-[0.12em] text-[var(--amber-deep)] underline underline-offset-4"
                      >
                        PDF
                      </a>
                    )}
                  </div>
                  <p className="mono mt-1 text-[11px] text-[var(--muted-ink)]">{a.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="inline-cta">
          <div>
            <h2>Want to work with the team?</h2>
            <p>
              We are looking for technical reviewers, enclosure partners and people who can help us
              get from a benchmarked model to a measured coupon.
            </p>
          </div>
          <div className="cta-actions">
            <Link href="/contact" className="button button-amber">
              Contact the team <ArrowUpRight size={16} aria-hidden />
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
