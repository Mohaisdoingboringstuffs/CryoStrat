import { ArrowUpRight } from "lucide-react";
import type { TeamData } from "@/lib/strato-api";
import { COMPANY, PRODUCT } from "@/lib/brand";
import { Kicker, PlaceholderBlock } from "./ui";

/**
 * Static team page. The roster is imported at build time from
 * mini-services/physics-service/data/team.json, so this page does not depend
 * on the Flask service being online.
 */
export default function Team({ data }: { data: TeamData }) {
  const anyPlaceholder = data.members.some((m) => m.placeholder) ?? false;

  return (
    <div className="space-y-12">
      <section>
        <Kicker>Company and team</Kicker>
        <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-zinc-950 md:text-4xl">
          Who is building {PRODUCT}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-500">
          {COMPANY} is a small student team building {PRODUCT}. The roster, mentor and scientific
          anchors are listed below.
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-zinc-200 p-5">
            <h2 className="text-sm font-semibold text-zinc-950">Why this team</h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              The team combines a physics mentor with student work on the heat-balance model,
              site and documentation. The project has been run in the open: assumptions,
              corrections and unresolved mismatches are published rather than hidden.
            </p>
            <p className="mt-3 border-l-2 border-orange-500 bg-orange-50/70 px-4 py-3 text-sm leading-relaxed text-orange-950">The project began with a simple engineering question: can an enclosure reject more heat without adding another powered system? The team is keeping the answer public while the model moves toward a measured prototype.</p>
          </div>
          <div className="rounded-lg border border-zinc-200 p-5">
            <h2 className="text-sm font-semibold text-zinc-950">Mission and direction</h2>
            <div className="mt-2 space-y-2 text-sm leading-relaxed text-zinc-600">
              <p>
                <span className="font-medium text-zinc-800">Mission:</span>{" "}
                <span className="text-zinc-700">Build a measured, repairable cooling treatment for electronics that cannot depend on fans or pumps.</span>
              </p>
              <p>
                <span className="font-medium text-zinc-800">Vision:</span>{" "}
                <span className="text-zinc-700">Turn a literature result into a practical enclosure technology, one testable step at a time.</span>
              </p>
              <p>
                <span className="font-medium text-zinc-800">Values:</span>{" "}
                <span className="text-zinc-700">Be precise about evidence, open about uncertainty, and useful to the engineers who test the idea.</span>
              </p>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-zinc-500">
              These statements are short by design: they describe how the team works, not a polished slogan.
            </p>
          </div>
        </div>

        {anyPlaceholder && (
          <div className="mt-6 rounded-md border border-amber-200 bg-amber-50/60 px-4 py-3 text-sm text-amber-900">
            Some roster entries are still templates. Edit{" "}
            <span className="font-mono text-xs">mini-services/physics-service/data/team.json</span>{" "}
            and the site updates at build time. Do not publish placeholder people to judges.
          </div>
        )}
      </section>

      {data.mentor && (
        <section aria-label="Mentor">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
            Mentor
          </h2>
          <div className="mt-3 flex flex-col gap-4 rounded-lg border border-zinc-950 bg-white p-5 sm:flex-row sm:items-center sm:gap-5">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-zinc-950 font-mono text-base font-semibold text-white">
              {data.mentor.initials || "??"}
            </span>
            <div className="min-w-0">
              <h3 className="text-base font-semibold text-zinc-950">{data.mentor.name}</h3>
              <p className="mt-0.5 text-sm font-medium text-orange-700">{data.mentor.role}</p>
              {data.mentor.detail && (
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                  {data.mentor.detail}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      <section aria-label="Team members">
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
          Members
        </h2>
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.members.map((m) => (
            <article key={m.id} className="flex flex-col rounded-lg border border-zinc-200 bg-white p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-zinc-100 font-mono text-sm font-semibold text-zinc-700">
                  {m.initials || "??"}
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold leading-snug text-zinc-950">{m.name}</h3>
                  <p className="text-xs text-zinc-500">{m.role}</p>
                </div>
              </div>
              {(m.grade || m.school) && (
                <dl className="mt-4 space-y-1 border-t border-zinc-100 pt-3 text-xs">
                  {m.grade && (
                    <div className="flex gap-1.5">
                      <dt className="shrink-0 font-medium uppercase tracking-wider text-zinc-400">
                        Grade
                      </dt>
                      <dd className="text-zinc-700">{m.grade}</dd>
                    </div>
                  )}
                  {m.school && (
                    <div className="flex gap-1.5">
                      <dt className="shrink-0 font-medium uppercase tracking-wider text-zinc-400">
                        School
                      </dt>
                      <dd className="text-zinc-700">{m.school}</dd>
                    </div>
                  )}
                </dl>
              )}
              {m.focus ? (
                <p className="mt-3 text-sm leading-relaxed text-zinc-600">{m.focus}</p>
              ) : (
                <p className="mt-3 text-xs text-zinc-500">Role details will be added as each member publishes their project work.</p>
              )}
              {m.links.length > 0 && (
                <div className="mt-auto flex flex-wrap gap-2 pt-3">
                  {m.links.map((l, i) => (
                    <a
                      key={i}
                      href={l.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center gap-0.5 rounded-[3px] border border-zinc-200 px-2.5 py-0.5 text-[11px] text-zinc-600 transition-colors hover:border-zinc-900 hover:text-zinc-950"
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

      <section aria-label="Advisors">
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
          Advisors
        </h2>
        {data.advisors && data.advisors.length > 0 ? (
          <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {data.advisors.map((a) => (
              <li key={a.name} className="rounded-lg border border-zinc-200 p-4">
                <p className="text-sm font-semibold text-zinc-950">{a.name}</p>
                <p className="mt-0.5 text-xs text-zinc-500">{a.role}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-zinc-500">
            No advisors are listed yet.
          </p>
        )}
      </section>

      <section className="border-t border-zinc-200 pt-10">
        <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
          What this project stands on
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600">
          {PRODUCT} does not claim to have invented radiative cooling. It applies a documented
          materials result — anodic porous alumina on aluminum — to an enclosure problem that the
          literature shows is real. The model is benchmarked against the literature, not validated
          against a measurement of the team's own coating.
        </p>
        <ol className="mt-6 space-y-4">
          {data.anchors.map((a, i) => (
            <li key={a.url} className="flex gap-4">
              <span className="font-mono text-xs text-zinc-300">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <a
                  href={a.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center text-sm font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4 hover:decoration-orange-600"
                >
                  {a.label}
                </a>
                <p className="mt-0.5 font-mono text-xs text-zinc-500">{a.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
