import type { ActivityData } from "@/lib/strato-api";
import { TagChip } from "./ui";

/**
 * Static activity log. The entries are imported at build time from
 * mini-services/physics-service/data/activity.json so this page works without
 * the Flask service. The JSON file stays the canonical editable source.
 */
export default function Activity({ data }: { data: ActivityData }) {
  return (
    <div>
      {data.updated ? (
        <p className="note mb-5">
          Last updated {data.updated}. {data.note ?? ""}
        </p>
      ) : null}

      <ol className="activity-list">
        {data.entries.map((e, i) => (
          <li key={`${e.date}-${i}`} className="activity-item">
            <span
              aria-hidden
              className="activity-dot"
              style={{
                backgroundColor:
                  e.tag === "AUDIT"
                    ? "#0f3d2e"
                    : e.tag === "SIM"
                      ? "#b7791f"
                      : e.tag === "DOC"
                        ? "#2f6f5a"
                        : e.tag === "EXPERIMENT"
                          ? "#F2A900"
                          : "#63716a",
              }}
            />
            <div className="activity-meta">
              <TagChip tag={e.tag} />
              <time className="activity-date">{e.date}</time>
            </div>
            <h3>{e.title}</h3>
            <p>{e.detail}</p>
          </li>
        ))}
        {data.entries.length === 0 && <li className="note">No activity entries yet.</li>}
      </ol>
    </div>
  );
}
