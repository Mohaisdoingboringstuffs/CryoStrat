import type { ActivityData } from "@/lib/strato-api";
import { Kicker, SectionTitle, TagChip } from "./ui";

/**
 * Static activity log. The entries are imported at build time from
 * mini-services/physics-service/data/activity.json so this page works without
 * the Flask service. The JSON file stays the canonical editable source.
 */
export default function Activity({ data }: { data: ActivityData }) {
  return (
    <div>
      <Kicker>Activity log</Kicker>
      <SectionTitle
        sub={`Dated engineering record: audits, model changes, verifications and site updates${
          data.updated ? `. Last updated ${data.updated}.` : "."
        }`}
      >
        Work in the open
      </SectionTitle>

      {data.note && <p className="mb-6 text-xs text-zinc-400">{data.note}</p>}

      <ol className="relative space-y-8 border-l border-zinc-200 pl-6">
        {data.entries.map((e, i) => (
          <li key={`${e.date}-${i}`} className="relative">
            <span
              aria-hidden
              className="absolute -left-[27px] top-1.5 h-2 w-2 rounded-full border-2 border-white"
              style={{
                backgroundColor:
                  e.tag === "AUDIT"
                    ? "#18181b"
                    : e.tag === "SIM"
                      ? "#ea580c"
                      : e.tag === "DOC"
                        ? "#047857"
                        : e.tag === "EXPERIMENT"
                          ? "#f59e0b"
                          : "#71717a",
              }}
            />
            <div className="flex flex-wrap items-center gap-2">
              <TagChip tag={e.tag} />
              <time className="font-mono text-xs text-zinc-400">{e.date}</time>
            </div>
            <h3 className="mt-1.5 text-sm font-semibold text-zinc-950">{e.title}</h3>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-zinc-600">{e.detail}</p>
          </li>
        ))}
        {data.entries.length === 0 && (
          <li className="text-sm text-zinc-400">No activity entries yet.</li>
        )}
      </ol>
    </div>
  );
}
