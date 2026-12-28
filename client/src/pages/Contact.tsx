import { useState } from "react";
import { ArrowUpRight, Check, Clipboard, Code2, Download, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import SiteLayout from "../components/SiteLayout";
import RichTitle from "../components/RichTitle";
import { gmailComposeUrl } from "../data/contact";
import { usePortfolioContent } from "../data/portfolioContent";

export default function Contact() {
  const content = usePortfolioContent();
  const profile = content.profile;
  const email = profile.email;
  const pages = content.pages.contact;
  const resumePath = profile.resumeUrl || "/Adepu-Kumaraswamy-Resume.pdf";
  const socials = { github: profile.github, linkedin: profile.linkedin };
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <SiteLayout
      title="Contact — Adepu Kumaraswamy"
      description="Contact Adepu Kumaraswamy in Hyderabad about a role, project, or conversation. Find email, phone, LinkedIn, GitHub, and résumé links."
    >
      <section className="page-container page-intro contact-intro" aria-labelledby="contact-title">
        <p className="eyebrow"><span className="eyebrow-dot" /> {pages.eyebrow} <span>/</span> {profile.location.toUpperCase()}</p>
        <h1 id="contact-title"><RichTitle text={pages.title} fallback="Let’s make the next step *count.*" /></h1>
        <p className="contact-intro__text">{pages.intro}</p>
      </section>

      <section className="contact-main page-container" aria-label="Contact details">
        <div className="contact-card contact-card--primary">
          <span className="micro-label">{pages.primaryLabel}</span>
          <h2><RichTitle text={pages.primaryTitle} fallback="Send me *a note.*" /></h2>
          <a className="contact-email-link" href={gmailComposeUrl(undefined, undefined, email)} target="_blank" rel="noreferrer">{email}<ArrowUpRight size={19} /></a>
          <a className="button button--coral contact-compose" href={gmailComposeUrl(undefined, undefined, email)} target="_blank" rel="noreferrer">{pages.gmailButtonLabel} <ArrowUpRight size={16} /></a>
          <button className="copy-email" type="button" onClick={copyEmail} aria-live="polite">{copied ? <Check size={16} /> : <Clipboard size={16} />}{copied ? pages.copiedLabel : pages.copyEmailLabel}</button>
          <Code2 className="contact-card__spark" size={104} strokeWidth={1.05} aria-hidden="true" />
        </div>
        <div className="contact-card contact-card--details">
          <div className="contact-detail"><span className="contact-detail__icon"><Phone size={17} /></span><div><small>{pages.phoneLabel}</small><a href={profile.phoneHref}>{profile.phoneDisplay}</a></div></div>
          <div className="contact-detail"><span className="contact-detail__icon"><MapPin size={17} /></span><div><small>{pages.basedInLabel}</small><span>{profile.location}</span></div></div>
          <a className="contact-social-link" href={socials.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /><span><small>LINKEDIN</small><b>{pages.socialLabels.linkedin}</b></span><ArrowUpRight size={16} /></a>
          <a className="contact-social-link" href={socials.github} target="_blank" rel="noreferrer"><Github size={18} /><span><small>GITHUB</small><b>{pages.socialLabels.github}</b></span><ArrowUpRight size={16} /></a>

        </div>
      </section>

      <section className="contact-bottom page-container"><div><span className="micro-label">{pages.bottomLabel}</span><p>{pages.bottomText}</p></div><a className="button button--dark" href={resumePath} download>{pages.resumeLabel} <Download size={16} /></a></section>
      <section className="contact-note page-container"><Mail size={17} /><p>{pages.noteText}</p></section>
    </SiteLayout>
  );
}
