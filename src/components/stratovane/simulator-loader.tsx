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
        <p className="text-sm leading-relaxed text-zinc-500">
          The static model outputs and limitations on this page remain available. To use the
          live controls, start the Python physics service from{" "}
          <code className="rounded bg-zinc-100 px-1 py-0.5 font-mono text-[12px] text-zinc-700">
            mini-services/physics-service
          </code>{" "}
          and reload.
        </p>
      </div>
    );
  }

  if (!meta) {
    return (
      <div className="flex items-center gap-2 rounded-lg border border-zinc-200 px-4 py-6 text-sm text-zinc-500">
        <Spinner />
        Loading model metadata…
      </div>
    );
  }

  return <Simulator meta={meta} />;
}
