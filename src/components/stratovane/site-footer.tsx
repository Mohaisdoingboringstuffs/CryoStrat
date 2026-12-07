import Link from "next/link";
import type { ReactNode } from "react";
import {
  CATEGORY,
  COMPANY,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  ENGINEERING_REPO_URL,
  MODEL_VERSION,
  PRODUCT,
  TAGLINE,
} from "@/lib/brand";

function FooterLabel({ children }: { children: ReactNode }) {
  return <h3 className="footer-label">{children}</h3>;
}

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" className="wordmark wordmark-footer" aria-label={`${COMPANY} home`}>
              <span>CRYOSTAT</span>
              <i aria-hidden />
              <small style={{ color: "#8fa99a" }}>{TAGLINE}</small>
            </Link>
            <p>
              {COMPANY} is developing {PRODUCT}, a passive radiative cooling treatment for aluminum
              electronics enclosures. The current work is a heat-balance model and a public
              simulator — not a measured product.
            </p>
            <p className="footer-model">
              Preliminary engineering model, not flight-proven. Results use literature optical
              properties and assumed scenario inputs. No measured product performance or flight
              heritage is claimed. Model v{MODEL_VERSION}.
            </p>
            <a className="text-link text-link-light" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
          </div>

          <div className="footer-col">
            <FooterLabel>Contact</FooterLabel>
            <a href={`mailto:${CONTACT_EMAIL}`}>Email the team</a>
            <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}>{CONTACT_PHONE}</a>
            <Link href="/contact">Pilot and review inquiries</Link>
            <a href={ENGINEERING_REPO_URL} target="_blank" rel="noreferrer">
              Engineering repository
            </a>
          </div>

          <div className="footer-col">
            <FooterLabel>Explore</FooterLabel>
            <Link href="/product">Product and technology</Link>
            <Link href="/markets">Markets and beachhead</Link>
            <Link href="/proof">Live model and limitations</Link>
            <Link href="/progress">Progress and activity log</Link>
          </div>

          <div className="footer-col">
            <FooterLabel>Project</FooterLabel>
            <p>
              Conrad Challenge 2026
              <br />
              {CATEGORY}
              <br />
              Student-led · Bangladesh
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © 2026 {COMPANY} · {TAGLINE}
          </span>
          <div>
            <Link href="/proof#glossary">Glossary</Link>
            <Link href="/proof#limitations">Limitations</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <span className="mono">Model v{MODEL_VERSION}</span>
        </div>
      </div>
    </footer>
  );
}
