import { ArrowUpRight, Award, Code2, Download, GraduationCap, Sparkles } from "lucide-react";
import SiteLayout from "../components/SiteLayout";
import RichTitle from "../components/RichTitle";
import SkillTag from "../components/SkillTag";
import { gmailComposeUrl } from "../data/contact";
import { usePortfolioContent } from "../data/portfolioContent";

export default function About() {
  const content = usePortfolioContent();
  const profile = content.profile;
  const skillGroups = content.skillGroups;
  const pages = content.pages.about;
  const resumePath = profile.resumeUrl || "/Adepu-Kumaraswamy-Resume.pdf";
  const socials = { linkedin: profile.linkedin };

  return (
    <SiteLayout
      title="About — Adepu Kumaraswamy"
      description="Learn about Adepu Kumaraswamy's computer science studies, full-stack development and artificial intelligence learning, education, projects, and goal of becoming a software architect."
    >
      <section className="page-container page-intro about-intro" aria-labelledby="about-title">
        <p className="eyebrow"><span className="eyebrow-dot" /> {pages.eyebrow} <span>/</span> {profile.location.toUpperCase()}</p>
        <h1 id="about-title"><RichTitle text={pages.title} fallback="Computer science, guided by *curiosity and purpose.*" /></h1>
        <div className="page-intro__bottom">
          <p>{pages.intro}</p>
          <a className="button button--dark" href={resumePath} download>{pages.resumeLabel} <Download size={16} /></a>
        </div>
      </section>

      <section className="about-story page-container" aria-labelledby="story-title">
        <div className="about-story__label"><span className="section-kicker"><span>01</span> {pages.storyKicker}</span><Code2 className="about-story__mark" size={34} strokeWidth={1.35} aria-hidden="true" /></div>
        <div className="about-story__body"><h2 id="story-title"><RichTitle text={pages.storyTitle} fallback="I care about what a product *changes for someone.*" /></h2>{pages.storyParagraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
      </section>

      <section className="about-direction" aria-labelledby="direction-title">
        <div className="about-direction__inner page-container"><div><p className="section-kicker"><span>02</span> {pages.directionKicker}</p><h2 id="direction-title"><RichTitle text={pages.directionTitle} fallback="From writing features *to shaping software.*" /></h2></div><div className="direction-note"><Sparkles size={18} /><p>{pages.directionText}</p><div className="direction-steps">{pages.directionSteps.map((step, index) => <span key={index}>{step}{index < pages.directionSteps.length - 1 ? <i /> : null}</span>)}</div></div></div>
      </section>

      <section className="education-section page-container" aria-labelledby="education-title">
        <div className="section-heading"><div><p className="section-kicker"><span>03</span> {pages.educationKicker}</p><h2 id="education-title"><RichTitle text={pages.educationTitle} fallback="Learning, *step by step.*" /></h2></div><GraduationCap size={27} strokeWidth={1.4} aria-hidden="true" /></div>
        <div className="education-timeline">{pages.education.map((item, index) => <article className="education-item" key={item.name}><span className="education-item__index">0{index + 1}</span><div className="education-item__content"><span className="micro-label">{item.date}</span><h3>{item.name}</h3><p>{item.place}</p></div><span className="education-item__note">{item.note}</span></article>)}</div>
      </section>

      <section className="skills-page-section page-container" aria-labelledby="skills-title">
        <div className="section-heading"><div><p className="section-kicker"><span>04</span> {pages.skillsKicker}</p><h2 id="skills-title"><RichTitle text={pages.skillsTitle} fallback="The toolkit I’m *building with.*" /></h2></div><p className="section-heading__aside">{pages.skillsAside}</p></div>
        <div className="skills-page-grid">{skillGroups.map((group, index) => <article className="skills-page-card" key={group.title}><span className="micro-label">0{index + 1} {pages.toolkitSuffix}</span><h3>{group.title}</h3><div className="tag-list tag-list--large">{group.items.map((item) => <SkillTag key={item} name={item} iconSize={17} />)}</div></article>)}</div>
        <p className="skills-caveat">{pages.skillsCaveat}</p>
      </section>

      <section className="experience-section page-container" aria-labelledby="experience-title">
        <div className="section-heading"><div><p className="section-kicker"><span>05</span> {pages.experienceKicker}</p><h2 id="experience-title"><RichTitle text={pages.experienceTitle} fallback="Learning through *different settings.*" /></h2></div></div>
        <div className="experience-grid">
          {pages.experience.slice(0, 1).map((item, index) => <article key={index} className="experience-card"><span className="micro-label">{item.label}</span><h3>{item.title}</h3><p>{item.text}</p><Award className="experience-mark" size={24} strokeWidth={1.5} aria-hidden="true" /></article>)}
          {pages.experience.slice(1).map((item, index) => <article key={index} className="experience-card experience-card--accent"><span className="micro-label">{item.label}</span><h3>{item.title}</h3><p>{item.text}</p>{item.linkLabel ? <a className="text-link" href={socials.linkedin} target="_blank" rel="noreferrer">{item.linkLabel} <ArrowUpRight size={15} /></a> : null}</article>)}
        </div>
      </section>

      <section className="courses-section page-container" aria-labelledby="courses-title">
        <div className="courses-heading"><p className="section-kicker"><span>06</span> {pages.coursesKicker}</p><h2 id="courses-title"><RichTitle text={pages.coursesTitle} fallback="Foundations I’ve *been building.*" /></h2></div>
        <div className="course-list">{pages.courses.map((course, index) => <div key={index}><span>{String(index + 1).padStart(2, "0")}</span><b>{course.title}</b><small>{course.provider}</small></div>)}</div>
      </section>

      <section className="about-bottom page-container"><div><p className="section-kicker"><span>07</span> {pages.bottomKicker}</p><h2><RichTitle text={pages.bottomTitle} fallback="Good conversations make good *next steps.*" /></h2></div><a className="button button--coral" href={gmailComposeUrl(undefined, undefined, profile.email)} target="_blank" rel="noreferrer">{pages.contactMeLabel} <ArrowUpRight size={17} /></a></section>
    </SiteLayout>
  );
}
