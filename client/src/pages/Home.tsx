import type { ReactNode } from "react";
import { Fragment } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Download, Github, Linkedin, MapPin } from "lucide-react";
import { Link } from "wouter";
import ProjectCard from "../components/ProjectCard";
import SiteLayout from "../components/SiteLayout";
import RichTitle from "../components/RichTitle";
import SkillTag from "../components/SkillTag";
import { gmailComposeUrl } from "../data/contact";
import { usePortfolioContent } from "../data/portfolioContent";

function heroLine(text: string, fallback: string): ReactNode {
  const clean = text?.trim() ? text.trim() : fallback;
  const parts = clean.split(/(\*[^*]+\*)/g).filter(Boolean);
  return parts.map((part, i) =>
    part.startsWith("*") && part.endsWith("*") ? <em key={i}>{part.slice(1, -1)}</em> : <span key={i}>{part}</span>,
  );
}

export default function Home() {
  const content = usePortfolioContent();
  const { profile } = content;
  const pages = content.pages.home;
  const featured = content.projects.filter((p) => p.tier === "featured");
  const homeFeatured = featured.slice(0, 3);
  const homeSkills = content.skillGroups.slice(0, 4);
  const marqueeSkills = [...new Set(content.skillGroups.flatMap((group) => group.items))];
  const resumePath = profile.resumeUrl || "/Adepu-Kumaraswamy-Resume.pdf";
  const socials = { github: profile.github, linkedin: profile.linkedin };

  return (
    <SiteLayout
      title={`${profile.name} — Web Developer`}
      description="Meet Adepu Kumaraswamy, a Hyderabad-based full-stack developer and computer science student exploring artificial intelligence and working toward software architecture."
    >
      <section className="home-hero page-container" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> {(profile.roleLine || "WEB DEVELOPER / COMPUTER SCIENCE STUDENT").toUpperCase()}</p>
          <h1 id="home-title"><span className="hero-line-1">{heroLine(profile.heroLine1, "Software for *real needs.*")}</span><br /><span>{heroLine(profile.heroLine2, "Built with curiosity.")}</span></h1>
          <p className="hero-intro">{profile.heroIntro}</p>
          <div className="hero-actions">
            <Link className="button button--dark" href="/works">{pages.heroPrimaryLabel} <ArrowDownRight size={17} /></Link>
            <a className="button button--quiet" href={resumePath} download>{pages.heroResumeLabel} <Download size={16} /></a>
          </div>
          <div className="hero-meta"><span><MapPin size={15} /> {profile.location}</span><span className="meta-separator" />{pages.heroMetaLine}</div>
        </div>
        <div className="hero-art hero-art--browser" aria-label="A browser window showing a web interface under construction">
          <div className="hero-browser__chrome"><span className="hero-browser__dots"><i /><i /><i /></span><span className="hero-browser__url">{pages.heroArtUrlLabel}</span><span className="hero-browser__live"><span className="live-dot" /> {pages.heroArtLiveLabel}</span></div>
          <div className="hero-browser__body">
            <div className="hero-browser__page">
              <span className="hero-page__kicker">{pages.heroArtKicker}</span>
              <span className="hero-page__line hero-page__line--long" />
              <span className="hero-page__line hero-page__line--short" />
              <span className="hero-page__cards"><i /><i /><i /></span>
              <span className="hero-page__button">{pages.heroArtButtonLabel}</span>
            </div>
            <div className="hero-browser__code" aria-hidden="true">
              <span><i className="tok-k">const</i> page = <i className="tok-f">build</i>({"{"}</span>
              <span>&nbsp;&nbsp;layout: <i className="tok-s">"responsive"</i>,</span>
              <span>&nbsp;&nbsp;data: <i className="tok-f">fetch</i>(),</span>
              <span>&nbsp;&nbsp;design: <i className="tok-s">"systems"</i></span>
              <span>{"}"});</span>
            </div>
          </div>
          <div className="hero-art__bottomline"><span>{pages.heroArtBottomLine}</span><ArrowRight size={13} aria-hidden="true" /></div>
        </div>
        <a className="scroll-cue" href="#selected-work"><span>{pages.scrollCueLabel}</span><i /></a>
      </section>

      <div className="skills-marquee" aria-hidden="true">
        <div className="skills-marquee__track">
          {[...marqueeSkills, ...marqueeSkills].map((skill, index) => (
            <span className="skills-marquee__item" key={`${skill}-${index}`}>{skill}<i aria-hidden="true">·</i></span>
          ))}
        </div>
      </div>

      <section className="path-strip" aria-label="My development direction">
        <div className="path-strip__inner page-container">
          <div className="path-strip__intro"><span className="micro-label">{pages.pathKicker}</span><h2><RichTitle text={pages.pathTitle} fallback="Understand the need. *Make it useful.*" /></h2></div>
          <div className="path-steps">
            {pages.steps.map((step, index) => (
              <Fragment key={`${step.label}-${index}`}>
                <div className={`path-step${index === pages.steps.length - 1 ? " path-step--future" : ""}`}><span>{step.label}</span><b>{step.value}</b><small>{step.note}</small></div>
                {index < pages.steps.length - 1 ? <ArrowRight className="path-arrow" size={18} aria-hidden="true" /> : null}
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      <section className="featured-section page-container" id="selected-work" aria-labelledby="selected-work-title">
        <div className="section-heading">
          <div><p className="section-kicker"><span>01</span> {pages.featuredKicker}</p><h2 id="selected-work-title"><RichTitle text={pages.featuredTitle} fallback="Ideas tested in *working software.*" /></h2></div>
          <div className="section-heading__aside"><p>{pages.featuredAside}</p><Link className="text-link" href="/works">{pages.featuredSeeAllLabel} <ArrowUpRight size={16} /></Link></div>
        </div>
        <div className="project-grid project-grid--featured">{homeFeatured.map((project) => <ProjectCard key={project.slug} project={project} compact />)}</div>
        <p className="featured-note">{pages.featuredNoteBefore} <Link href="/works#mini-projects">{pages.featuredNoteLink}</Link> {pages.featuredNoteAfter}</p>
      </section>

      <section className="home-intro page-container" aria-labelledby="home-intro-title">
        <div className="home-intro__label">
          <p className="section-kicker"><span>02</span> {pages.introKicker}</p>
          <span className="about-monogram about-monogram--ink" aria-hidden="true">AK<span>.</span></span>
        </div>
        <div className="home-intro__body">
          <h2 id="home-intro-title"><RichTitle text={pages.introTitle} fallback="The best ideas start with *a real need.*" /></h2>
          {pages.introParagraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          <div className="home-intro__actions">
            <Link className="text-link" href="/about">{pages.introMoreLabel} <ArrowUpRight size={16} /></Link>
            <a className="text-link" href={gmailComposeUrl(undefined, undefined, profile.email)} target="_blank" rel="noreferrer">{pages.introSayHelloLabel} <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="home-about-band">
        <div className="home-about-band__inner page-container">
          <div className="home-about-band__label"><span className="section-kicker"><span>03</span> {pages.bandKicker}</span><span className="about-monogram" aria-hidden="true">AK<span>.</span></span></div>
          <div className="home-about-band__copy"><h2><RichTitle text={pages.bandTitle} fallback="Ideas are only the beginning. *I build the next step.*" /></h2><p>{pages.bandText}</p><Link className="text-link text-link--light" href="/about">{pages.introMoreLabel} <ArrowUpRight size={16} /></Link></div>
          <div className="home-about-band__facts">{pages.bandFacts.map((fact, index) => <div key={`${fact.label}-${index}`}><span>{fact.label}</span><b>{fact.value}</b><small>{fact.note}</small></div>)}</div>
        </div>
      </section>

      <section className="home-skills page-container" aria-labelledby="home-skills-title">
        <div className="section-heading">
          <div><p className="section-kicker"><span>04</span> {pages.skillsKicker}</p><h2 id="home-skills-title"><RichTitle text={pages.skillsTitle} fallback="A toolkit that *keeps growing.*" /></h2></div>
          <div className="section-heading__aside"><p>{pages.skillsAside}</p><Link className="text-link" href="/skills">{pages.skillsExploreLabel} <ArrowUpRight size={16} /></Link></div>
        </div>
        <div className="home-skills__grid">
          {homeSkills.map((group, index) => (
            <article className="home-skill-card" key={group.title}>
              <span className="micro-label">0{index + 1}</span>
              <h3>{group.title}</h3>
              <p>{group.focus}</p>
              <div className="tag-list">{group.items.map((item) => <SkillTag key={item} name={item} />)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="principles-section page-container" aria-labelledby="principles-title">
        <div className="principles-heading"><p className="section-kicker"><span>05</span> {pages.principlesKicker}</p><h2 id="principles-title"><RichTitle text={pages.principlesTitle} fallback="Small details. *Whole-system curiosity.*" /></h2><p>{pages.principlesIntro}</p></div>
        <div className="principles-list">
          {pages.principles.map((principle, index) => <article key={`${principle.label}-${index}`}><span>{principle.label}</span><h3>{principle.title}</h3><p>{principle.text}</p></article>)}
        </div>
      </section>

      <section className="home-snapshot page-container" aria-labelledby="snapshot-title">
        <div className="section-heading">
          <div><p className="section-kicker"><span>06</span> {pages.snapshotKicker}</p><h2 id="snapshot-title"><RichTitle text={pages.snapshotTitle} fallback="Study, training, *and steady practice.*" /></h2></div>
          <Link className="text-link" href="/about">{pages.snapshotFullStoryLabel} <ArrowUpRight size={16} /></Link>
        </div>
        <div className="snapshot-grid">
          {pages.snapshotCards.map((card, index) => <article key={`${card.label}-${index}`} className={`snapshot-card${index === pages.snapshotCards.length - 1 ? " snapshot-card--accent" : ""}`}><span className="micro-label">{card.label}</span><h3>{card.title}</h3><p>{card.text}</p></article>)}
        </div>
      </section>

      <section className="home-socials page-container" aria-labelledby="socials-title">
        <div>
          <p className="section-kicker"><span>07</span> {pages.socialsKicker}</p>
          <h2 id="socials-title"><RichTitle text={pages.socialsTitle} fallback="Follow the *build in public.*" /></h2>
          <p>{pages.socialsText}</p>
        </div>
        <div className="social-row">
          <a href={socials.github} target="_blank" rel="noreferrer"><Github size={20} /><span><small>GITHUB</small><b>{pages.socials.githubLabel}</b></span><ArrowUpRight size={16} /></a>
          <a href={socials.linkedin} target="_blank" rel="noreferrer"><Linkedin size={20} /><span><small>LINKEDIN</small><b>{pages.socials.linkedinLabel}</b></span><ArrowUpRight size={16} /></a>

        </div>
      </section>

      <section className="home-cta page-container">
        <div><p className="section-kicker"><span>08</span> {pages.ctaKicker}</p><h2><RichTitle text={pages.ctaTitle} fallback="Have a role or idea in *mind?*" /></h2><p>{pages.ctaText}</p></div>
        <a className="button button--coral" href={gmailComposeUrl(undefined, undefined, profile.email)} target="_blank" rel="noreferrer">{pages.contactMeLabel} <ArrowUpRight size={17} /></a>
      </section>
    </SiteLayout>
  );
}
