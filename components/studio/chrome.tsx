import { ArrowUp, ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/site";
import { WaveMark } from "./art";
import { studioLinks } from "./content";
import { MobileNav } from "./interactions";

export const projectMailto = `${SITE.emailHref}?subject=New%20project%20with%20The%20Tech%20Tune&body=Hi%20The%20Tech%20Tune%2C%0A%0AI%E2%80%99d%20like%20to%20talk%20about%20a%20project.%0A%0AHere%E2%80%99s%20what%20I%20have%20in%20mind%3A%0A`;

export function StudioBrand({ href = "/" }: { href?: string }) {
  return (
    <a className="studio-brand" href={href}>
      <WaveMark />
      <span>The Tech Tune<span className="studio-brand-dot">.</span></span>
    </a>
  );
}

function studioNav(atHome: boolean, contactHref: string) {
  return studioLinks.map((link) => ({
    label: link.label,
    href: link.href === "#contact" ? (atHome ? link.href : contactHref) : link.href,
  }));
}

export function StudioHeader({
  contactHref = "#contact",
  atHome = true,
  links = studioNav(atHome, contactHref),
  currentPath,
  actionLabel = "Let’s Talk",
}: {
  contactHref?: string;
  atHome?: boolean;
  links?: readonly { label: string; href: string }[];
  currentPath?: string;
  actionLabel?: string;
}) {
  return (
    <header className="studio-header studio-frame">
      <StudioBrand />
      <nav className="studio-desktop-nav" aria-label="Main navigation">
        {links.map((link) => <a key={link.label} href={link.href} aria-current={link.href === currentPath ? "page" : undefined}>{link.label}</a>)}
      </nav>
      <a className="studio-button studio-header-cta" href={contactHref}>
        {actionLabel} <ArrowUpRight aria-hidden="true" size={17} />
      </a>
      <MobileNav links={links} currentPath={currentPath} />
    </header>
  );
}

export function StudioFooter({ sharePath = "/", atHome = true }: { sharePath?: string; atHome?: boolean }) {
  const shareUrl = encodeURIComponent(`https://thetechtune.com${sharePath}`);
  const links = studioNav(atHome, "#contact");

  return (
    <footer className="studio-footer">
      <div className="studio-frame">
        <div className="studio-footer-grid">
          <div><StudioBrand /><p>We make digital click.</p></div>
          <nav aria-label="Footer navigation">
            <span>Explore</span>
            {links.map((link) => <a key={link.label} href={link.href}>{link.label}</a>)}
          </nav>
          <address>
            <span>Say hello</span>
            <a href={SITE.emailHref}>{SITE.email}</a>
            <a href={SITE.phoneHref}>{SITE.phone}</a>
            <a href={SITE.mapsHref}>117/N/70, 3rd floor, Kakadeo<br />Kanpur, U.P. 208025</a>
          </address>
          <nav aria-label="Share this page">
            <span>Share the studio</span>
            <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}>
              Share on LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href={`https://api.whatsapp.com/send?text=${shareUrl}`}>
              Share on WhatsApp <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </nav>
        </div>
        <div className="studio-footer-bottom">
          <p>© {new Date().getFullYear()} The Tech Tune.</p>
          <a href="/privacy">Privacy</a>
          <a href="/tnc">Terms</a>
          <a href="#top">Back to top <ArrowUp size={17} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
