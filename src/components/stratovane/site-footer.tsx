import Link from "next/link";
import type { ReactNode } from "react";
import {
  CATEGORY,
  COMPANY,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  ENGINEERING_REPO_URL,
  MODEL_VERSION,
  TAGLINE,
} from "@/lib/brand";

function FooterLabel({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
      {children}
    </h3>
  );
}

const footerLink =
  "inline-flex min-h-11 items-center text-xs text-zinc-600 underline decoration-zinc-300 underline-offset-2 transition-colors hover:text-orange-700 hover:decoration-orange-600";

export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 py-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <FooterLabel>Model status</FooterLabel>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-zinc-500">
              Preliminary engineering model, not flight-proven. Results use literature optical
              properties and assumed scenario inputs. No measured product performance or flight
              heritage is claimed.
            </p>
            <p className="mt-2 font-mono text-[11px] text-zinc-400">
              Model v{MODEL_VERSION} · {COMPANY}
            </p>
          </div>

          <div>
            <FooterLabel>Contact</FooterLabel>
            <ul className="mt-2 space-y-1.5">
              <li>
                <a className={footerLink} href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a className={footerLink} href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}>
                  {CONTACT_PHONE}
                </a>
              </li>
              <li>
                <Link className={footerLink} href="/contact">
                  Partner, pilot and investor inquiries
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <FooterLabel>Explore</FooterLabel>
            <ul className="mt-2 space-y-1.5">
              <li>
                <Link className={footerLink} href="/product">
                  Product and technology
                </Link>
              </li>
              <li>
                <Link className={footerLink} href="/proof">
                  Live model and limitations
                </Link>
              </li>
              <li>
                <Link className={footerLink} href="/progress">
                  Progress and roadmap
                </Link>
              </li>
              <li>
                <a
                  className={footerLink}
                  href={ENGINEERING_REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  Engineering repository
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-zinc-200 py-3.5 text-[11px] text-zinc-500">
          <p>
            © 2026 {COMPANY} · {TAGLINE}
          </p>
          <p className="font-mono text-[10px] text-zinc-400">
            Conrad Challenge 2026 · {CATEGORY}
          </p>
        </div>
      </div>
    </footer>
  );
}
