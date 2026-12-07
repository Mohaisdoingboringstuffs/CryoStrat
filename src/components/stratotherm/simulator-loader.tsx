"use client";

import { useEffect, useState } from "react";
import { api, type Meta } from "@/lib/strato-api";
import Simulator from "./simulator";
import { ErrorNote, Spinner } from "./ui";

/**
 * Loads the model metadata on the client, then mounts the interactive
 * simulator. If the Flask physics service is offline, the rest of the Proof
 * page still renders the static model outputs and limitations.
 */
export default function SimulatorLoader() {
  const [meta, setMeta] = useState<Meta | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    api
      .meta()
      .then((m) => {
        if (alive) {
          setMeta(m);
          setErr(null);
        }
      })
      .catch((e) => {
        if (alive) setErr(e instanceof Error ? e.message : String(e));
      });
    return () => {
      alive = false;
    };
  }, []);

  if (err) {
    return (
      <div className="space-y-3">
        <ErrorNote message={`Live simulator unavailable: ${err}`} />
        <p className="text-[13px] leading-relaxed text-[var(--muted-ink)]">
          The static model outputs and limitations on this page remain available. To use the
          live controls, start the Python physics service from{" "}
          <code className="bg-[var(--paper)] px-1 py-0.5 font-mono text-[12px] text-[var(--ink)]">
            mini-services/physics-service
          </code>{" "}
          and reload.
        </p>
      </div>
    );
  }

  if (!meta) {
    return (
      <div className="flex items-center gap-2 border border-[var(--line)] px-4 py-6 text-[13px] text-[var(--muted-ink)]">
        <Spinner />
        Loading model metadata…
      </div>
    );
  }

  return <Simulator meta={meta} />;
}
