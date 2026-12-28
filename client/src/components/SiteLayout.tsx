import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, Github, Linkedin, Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { gmailComposeUrl } from "../data/contact";
import { usePortfolioContent } from "../data/portfolioContent";


type SiteLayoutProps = {
  children: ReactNode;
  title: string;
  description: string;
};

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 48 48" role="img" aria-label="Adepu Kumaraswamy logo">
        <rect x="2" y="2" width="44" height="44" rx="9" fill="#101a3d" />
        <path d="M13 36 24 11l11 25" fill="none" stroke="#eef1f6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17.5 27.5h13" stroke="#e0582b" strokeWidth="4" strokeLinecap="round" />
        <rect x="35" y="8" width="7" height="7" rx="1.5" fill="#e0582b" />
      </svg>
    </span>
  );
}

export default function SiteLayout({ children, title, description }: SiteLayoutProps) {
  const [path] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const content = usePortfolioContent();
  const profile = content.profile;
  const socials = { github: profile.github, linkedin: profile.linkedin };
  const nav = content.pages.navigation;
  const footer = content.pages.footer;
  const navigation = [
    { href: "/", label: nav.homeLabel },
    { href: "/works", label: nav.worksLabel },
    { href: "/skills", label: nav.skillsLabel },
    { href: "/about", label: nav.aboutLabel },
    { href: "/contact", label: nav.contactLabel },
  ];

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
    document.title = title;
    const descriptionTag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (descriptionTag) descriptionTag.content = description;
  }, [path, title, description]);

  useEffect(() => {
    const main = document.getElementById("main");
    const sections = main ? Array.from(main.querySelectorAll<HTMLElement>(":scope > section")).slice(1) : [];
    if (sections.length === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08, rootMargin: "0px 0px -32px 0px" });

    sections.forEach((section) => {
      section.classList.add("page-reveal");
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, [path]);

  const isActive = (href: string) =>
    href === "/" ? path === "/" : href === "/works" ? path.startsWith("/works") : path === href;

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">{nav.skipLabel}</a>
      <header className="site-header">
        <div className="header-inner">
          <Link href="/" className="brand" aria-label="Adepu Kumaraswamy — home">
            <BrandMark />
            <span className="brand-name">{nav.brandName}<span>.</span></span>
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <nav id="primary-navigation" className={`primary-nav${menuOpen ? " is-open" : ""}`} aria-label="Primary navigation">
            {navigation.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`${isActive(item.href) ? "is-active" : ""}${item.href === "/contact" ? " nav-contact" : ""}`}
              >
                <span>{item.label}</span>
                {item.href !== "/contact" && <small>0{index + 1}</small>}
                {item.href === "/contact" && <ArrowUpRight size={15} />}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main id="main" className="page-content page-enter">{children}</main>

      <footer className="site-footer">
        <div className="footer-inner">
          <Link className="footer-brand" href="/">
            <BrandMark />
            <span>{footer.brandName}</span>
          </Link>
          <p>{content.pages.footer.tagline}</p>
          <div className="footer-links">
            <Link href="/works">{footer.worksLabel}</Link>
            <Link href="/skills">{footer.skillsLabel}</Link>
            <Link href="/about">{footer.aboutLabel}</Link>
            <a href={gmailComposeUrl(undefined, undefined, profile.email)} target="_blank" rel="noreferrer">{footer.contactMeLabel}</a>
          </div>
          <div className="footer-socials" aria-label="Social links">
            <a href={socials.github} target="_blank" rel="noreferrer" aria-label="Adepu Kumaraswamy on GitHub"><Github size={16} /></a>
            <a href={socials.linkedin} target="_blank" rel="noreferrer" aria-label="Adepu Kumaraswamy on LinkedIn"><Linkedin size={16} /></a>

          </div>
          <span className="footer-year">© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}
