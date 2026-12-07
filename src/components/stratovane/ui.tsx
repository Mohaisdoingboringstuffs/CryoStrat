"use client";

import Link from "next/link";
import { ReactNode, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Uppercase kicker label used above section titles. */
export function Kicker({ children }: { children: ReactNode }) {
  return (
    <div className="eyebrow">
      <span className="eyebrow-marker" aria-hidden />
      <span>{children}</span>
    </div>
  );
}

/** Cryostat Inc. mark: a finned enclosure with one hot fin. */
export function VaneMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("shrink-0", className)}>
      <rect width="24" height="24" fill="#0F3D2E" />
      <path d="M3 13 L13 3" stroke="#f6f8f6" strokeWidth="1.7" fill="none" />
      <path d="M7 21 L21 7" stroke="#f6f8f6" strokeWidth="1.7" fill="none" />
      <path d="M14 22 L22 14" stroke="#f6f8f6" strokeWidth="1.7" fill="none" />
      <path d="M10 16 L16 10" stroke="#F2A900" strokeWidth="2.4" fill="none" />
    </svg>
  );
}

/**
 * Instrument-style numeric field: type a value, press Enter (or blur) to commit,
 * ArrowUp/ArrowDown to step, Shift for x10. Out-of-range input snaps to the
 * nearest step inside [min, max]. Pairs with a slider above or below it.
 */
export function NumberField({
  value,
  onChange,
  min,
  max,
  step,
  unit,
  decimals,
  label,
  className,
}: {
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  unit?: string;
  decimals?: number;
  label: string;
  className?: string;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const d = decimals ?? (step >= 1 ? 0 : step >= 0.1 ? 1 : 2);
  const show = (v: number) => v.toFixed(d);

  const commit = (raw: string) => {
    const parsed = Number(raw.trim().replace(",", "."));
    if (!Number.isFinite(parsed)) return; // invalid input: keep previous value
    const snapped = Math.round(parsed / step) * step;
    const clamped = Math.min(max, Math.max(min, Number(snapped.toFixed(4))));
    if (clamped !== value) onChange(clamped);
  };

  const bump = (dir: 1 | -1, mult: number) => {
    const next = value + dir * step * mult;
    const clamped = Math.min(max, Math.max(min, Number(next.toFixed(4))));
    if (clamped !== value) onChange(clamped);
  };

  return (
    <div className={cn("relative", className)}>
      <input
        type="text"
        inputMode="decimal"
        autoComplete="off"
        spellCheck={false}
        value={draft ?? show(value)}
        aria-label={label}
        title="Type a value, press Enter. Arrow keys step, Shift+Arrow steps x10."
        onFocus={(e) => {
          setDraft(show(value));
          e.target.select();
        }}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={() => {
          if (draft !== null) commit(draft);
          setDraft(null);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            if (draft !== null) commit(draft);
            setDraft(null);
            e.currentTarget.blur();
          } else if (e.key === "Escape") {
            setDraft(null);
            e.currentTarget.blur();
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            bump(1, e.shiftKey ? 10 : 1);
          } else if (e.key === "ArrowDown") {
            e.preventDefault();
            bump(-1, e.shiftKey ? 10 : 1);
          }
        }}
        className={cn(
          "h-11 w-[92px] rounded-none border border-[var(--line-strong)] bg-white pr-9 text-right font-mono text-[13px] tabular-nums text-[var(--ink)] outline-none transition-colors",
          "hover:border-[var(--green)] focus:border-[var(--green)] focus:shadow-[inset_0_-2px_var(--amber)]"
        )}
      />
      {unit ? (
        <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-medium text-[var(--muted-ink)]">
          {unit}
        </span>
      ) : null}
    </div>
  );
}

export function SectionTitle({
  children,
  sub,
  eyebrow,
  action,
  actionHref,
}: {
  children: ReactNode;
  sub?: string;
  eyebrow?: string;
  action?: string;
  actionHref?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow ? (
          <div className="eyebrow">
            <span className="eyebrow-marker" aria-hidden />
            <span>{eyebrow}</span>
          </div>
        ) : null}
        <h2>{children}</h2>
      </div>
      {sub ? <p>{sub}</p> : null}
      {action && actionHref ? (
        <Link href={actionHref} className="text-link">
          {action} <ArrowUpRight size={15} aria-hidden />
        </Link>
      ) : null}
    </div>
  );
}

/** Small labeled number used in stat rows; tabular figures keep it steady. */
export function Stat({
  label,
  value,
  unit,
  hint,
}: {
  label: string;
  value: string;
  unit?: string;
  hint?: string;
}) {
  return (
    <div>
      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--muted-ink)]">
        {label}
      </p>
      <p className="mt-2 text-2xl font-medium tabular-nums tracking-[-0.03em] text-[var(--ink)]">
        {value}
        {unit ? <span className="ml-1 text-sm font-normal text-[var(--muted-ink)]">{unit}</span> : null}
      </p>
      {hint ? <p className="mt-1 text-xs leading-snug text-[var(--muted-ink)]">{hint}</p> : null}
    </div>
  );
}

export function MonoStat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="min-w-24">
      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--muted-ink)]">
        {label}
      </p>
      <p className="mt-1 font-mono text-sm font-medium tabular-nums text-[var(--ink)]">{value}</p>
      {hint ? <p className="text-[10px] text-[var(--muted-ink)]">{hint}</p> : null}
    </div>
  );
}

export function ErrorNote({ message }: { message?: string | null }) {
  if (!message) return null;
  return (
    <div
      role="alert"
      className="border-l-[3px] border-[var(--alert)] bg-[#fbeeea] px-4 py-3 text-sm text-[#7c2d1c]"
    >
      {message}
    </div>
  );
}

export function Spinner({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block h-4 w-4 animate-spin rounded-full border-2 border-[var(--line-strong)] border-t-[var(--green)]",
        className
      )}
    />
  );
}

export function TagChip({ tag }: { tag: string }) {
  const styles: Record<string, string> = {
    AUDIT: "bg-[var(--green-dark)] text-white",
    SIM: "bg-[var(--amber)] text-[var(--green-dark)]",
    DOC: "bg-[var(--green)] text-white",
    SITE: "bg-[var(--muted-ink)] text-white",
    EXPERIMENT: "bg-[#b7791f] text-white",
  };
  return (
    <span
      className={cn(
        "inline-block px-1.5 py-0.5 text-[9px] font-semibold tracking-[0.12em]",
        styles[tag] ?? "bg-[var(--paper)] text-[var(--muted-ink)]"
      )}
    >
      {tag}
    </span>
  );
}

export function ChartFrame({
  title,
  caption,
  children,
  right,
}: {
  title: string;
  caption?: string;
  children: ReactNode;
  right?: ReactNode;
}) {
  return (
    <figure className="border border-[var(--line)] bg-white">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] px-4 py-3">
        <span className="text-[13px] font-semibold text-[var(--ink)]">{title}</span>
        {right}
      </figcaption>
      <div className="px-2 py-3">{children}</div>
      {caption ? (
        <p className="border-t border-[var(--line)] px-4 py-3 text-[11px] leading-relaxed text-[var(--muted-ink)]">
          {caption}
        </p>
      ) : null}
    </figure>
  );
}
