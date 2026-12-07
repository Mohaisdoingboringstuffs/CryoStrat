"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { CATEGORY, COMPANY, CONTACT_EMAIL, CONTACT_PHONE, TAGLINE } from "@/lib/brand";
import { cn } from "@/lib/utils";

const NAV = [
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

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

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
    <header className="site-header">
      <div className="utility-bar">
        <div className="shell utility-inner">
          <div className="utility-left">
            <span className="eyebrow-marker" aria-hidden />
            <span>
              {COMPANY} · Conrad Challenge 2026
            </span>
          </div>
          <div className="utility-links">
            <span>{CATEGORY}</span>
            <a href={`mailto:${CONTACT_EMAIL}`}>Contact</a>
            <a className="utility-phone" href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}>
              {CONTACT_PHONE}
            </a>
          </div>
        </div>
      </div>

      <div className="main-nav-wrap">
        <div className="shell main-nav">
          <Link href="/" className="wordmark" aria-label={`${COMPANY} home`}>
            <span>CRYOSTAT</span>
            <i aria-hidden />
            <small>{TAGLINE}</small>
          </Link>

          <nav aria-label="Main" className="nav-links">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="nav-link"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/proof" className="button button-green nav-cta">
              Live model <ArrowUpRight size={14} aria-hidden />
            </Link>
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="mobile-menu-toggle"
          >
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="mobile-menu-backdrop"
          />
          <div id="mobile-menu" className="mobile-menu">
            <nav aria-label="Mobile" className="shell mobile-menu-inner">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "mr-3 h-1.5 w-1.5",
                      isActive(item.href) ? "bg-[var(--amber)]" : "bg-transparent"
                    )}
                  />
                  {item.label}
                </Link>
              ))}
              <Link href="/proof" className="button button-green mobile-cta" onClick={() => setOpen(false)}>
                Review the live model <ArrowUpRight size={15} aria-hidden />
              </Link>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
