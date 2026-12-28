import { ArrowUpRight, Compass } from "lucide-react";
import { Link } from "wouter";
import SiteLayout from "../components/SiteLayout";
import RichTitle from "../components/RichTitle";
import SkillTag from "../components/SkillTag";
import { gmailComposeUrl } from "../data/contact";
import { usePortfolioContent } from "../data/portfolioContent";

export default function Skills() {
  const content = usePortfolioContent();
  const skillGroups = content.skillGroups;
  const pages = content.pages.skills;
  const allSkills = skillGroups.flatMap((group) => group.items);

  return (
    <SiteLayout
      title="Skills — Adepu Kumaraswamy"
      description="Explore Adepu Kumaraswamy's toolkit across programming, full-stack web development, APIs, databases, and the artificial intelligence topics he is learning through projects."
    >
      <section className="page-container page-intro skills-intro" aria-labelledby="skills-page-title">
        <p className="eyebrow"><span className="eyebrow-dot" /> {pages.eyebrow}</p>
        <h1 id="skills-page-title"><RichTitle text={pages.title} fallback="The tools behind *my experiments.*" /></h1>
        <div className="page-intro__bottom">
          <p>{pages.intro}</p>
          <span className="intro-side-note"><b>{allSkills.length}</b> {pages.skillsCountLabel}<br /><small>{pages.groupsLabelPrefix} {skillGroups.length} {pages.groupsLabelSuffix}</small></span>
        </div>
      </section>

      <section className="skills-page-section page-container skills-page-section--full" aria-labelledby="all-skills-title">
        <div className="section-heading">
          <div>
            <p className="section-kicker"><span>01</span> {pages.toolkitKicker}</p>
            <h2 id="all-skills-title"><RichTitle text={pages.toolkitTitle} fallback="Grouped by *how I use them.*" /></h2>
          </div>
          <p className="section-heading__aside">{pages.toolkitAside}</p>
        </div>
        <div className="skills-page-grid skills-page-grid--eight">
          {skillGroups.map((group, index) => (
            <article className="skills-page-card" key={group.title}>
              <span className="micro-label">0{index + 1} {pages.toolkitSuffix}</span>
              <h3>{group.title}</h3>
              <p className="skills-card__focus">{group.focus}</p>
              <div className="tag-list tag-list--large">
                {group.items.map((item) => <SkillTag key={item} name={item} iconSize={17} />)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="skills-direction page-container" aria-labelledby="skills-direction-title">
        <div className="skills-direction__icon" aria-hidden="true"><Compass size={26} /></div>
        <div>
          <p className="section-kicker"><span>02</span> {pages.directionKicker}</p>
          <h2 id="skills-direction-title"><RichTitle text={pages.directionTitle} fallback="Growing across the stack. *Working toward architecture.*" /></h2>
        </div>
        <p>{pages.directionText}</p>
        <Link className="text-link" href="/about">{pages.directionLinkLabel} <ArrowUpRight size={16} /></Link>
      </section>

      <section className="home-cta page-container">
        <div>
          <p className="section-kicker"><span>03</span> {pages.ctaKicker}</p>
          <h2><RichTitle text={pages.ctaTitle} fallback="Have a role or project in *mind?*" /></h2>
          <p>{pages.ctaText}</p>
        </div>
        <a className="button button--coral" href={gmailComposeUrl(undefined, undefined, content.profile.email)} target="_blank" rel="noreferrer">{pages.contactMeLabel} <ArrowUpRight size={17} /></a>
      </section>
    </SiteLayout>
  );
}
