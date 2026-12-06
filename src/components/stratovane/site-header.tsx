"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { VaneMark } from "./ui";
import { COMPANY, TAGLINE } from "@/lib/brand";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/product", label: "Product" },
  { href: "/markets", label: "Markets" },
  { href: "/proof", label: "Proof" },
  { href: "/progress", label: "Progress" },
  { href: "/team", label: "Team" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="flex min-h-11 min-w-0 items-center gap-3"
          aria-label={`${COMPANY} home`}
        >
          <VaneMark className="h-7 w-7" />
          <span className="flex min-w-0 flex-col items-start leading-none">
            <span className="text-[15px] font-bold uppercase tracking-[0.14em] text-zinc-950">
              {COMPANY}
            </span>
            <span className="mt-1.5 hidden truncate text-[10px] uppercase tracking-[0.16em] text-zinc-400 md:block">
              {TAGLINE}
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden h-full items-center lg:flex">
          {NAV.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-16 shrink-0 items-center whitespace-nowrap border-b-2 px-2.5 text-[12px] uppercase tracking-[0.08em] transition-colors xl:px-3.5",
                  active
                    ? "border-orange-600 font-semibold text-zinc-950"
                    : "border-transparent font-medium text-zinc-500 hover:text-zinc-950"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact"
            className="inline-flex min-h-11 shrink-0 items-center rounded-md bg-zinc-950 px-4 text-xs font-medium text-white transition-colors hover:bg-zinc-800"
          >
            Partner with us
          </Link>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-zinc-300 text-zinc-800 transition-colors hover:border-zinc-500 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 lg:hidden"
        >
          {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </div>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="fixed inset-x-0 bottom-0 top-16 bg-zinc-950/20 lg:hidden"
          />
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-zinc-200 bg-white shadow-lg lg:hidden"
          >
            <nav aria-label="Mobile" className="mx-auto max-w-6xl px-4 pb-5 pt-2 sm:px-6">
              <ul className="divide-y divide-zinc-100">
                {NAV.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex min-h-12 items-center text-sm font-medium transition-colors",
                          active ? "text-zinc-950" : "text-zinc-600 hover:text-zinc-950"
                        )}
                      >
                        <span
                          aria-hidden
                          className={cn(
                            "mr-3 h-1.5 w-1.5 rounded-full",
                            active ? "bg-orange-600" : "bg-transparent"
                          )}
                        />
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-zinc-950 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
              >
                Partner with us
              </Link>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
