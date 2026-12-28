import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import NotFound from "./NotFound";
import ProjectArtwork from "../components/ProjectArtwork";
import SiteLayout from "../components/SiteLayout";
import SkillIcon from "../components/SkillIcon";
import SkillTag from "../components/SkillTag";
import { gmailComposeUrl } from "../data/contact";
import { usePortfolioContent } from "../data/portfolioContent";

type ProjectCaseStudyProps = {
  slug: string;
};

export default function ProjectCaseStudy({ slug }: ProjectCaseStudyProps) {
  const content = usePortfolioContent();
  const projects = content.projects;
  const pages = content.pages.caseStudy;
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projects[projectIndex];
  if (!project) return <NotFound />;

  const previous = projectIndex > 0 ? projects[projectIndex - 1] : undefined;
  const next = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : undefined;
  const position = `${String(projectIndex + 1).padStart(2, "0")} of ${String(projects.length).padStart(2, "0")}`;

  return (
    <SiteLayout
      title={`${project.title} — Project Notes | Adepu Kumaraswamy`}
      description={`${project.title}: a case-study overview, documented features, technologies, skills, and source links from Adepu Kumaraswamy.`}
    >
      <section className={`case-hero page-container case-hero--${project.artwork}`}>
        <div className="case-breadcrumb"><Link href="/works"><ArrowLeft size={15} /> {pages.allWorksLabel}</Link><span>/</span><span>{position}</span></div>
        <div className="case-hero__grid">
          <div className="case-hero__copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> {pages.projectNoteLabel} <span>/</span> {project.categoryLabel.toUpperCase()}</p>
            <h1>{project.title}</h1>
            <p className="case-summary">{project.summary}</p>
            <div className="case-actions">
              {project.demo ? <a className="button button--dark" href={project.demo} target="_blank" rel="noreferrer">{pages.visitLiveLabel} <ExternalLink size={15} /></a> : <span className="demo-unavailable">{pages.demoUnavailable}</span>}
              {project.source && <a className="button button--quiet" href={project.source} target="_blank" rel="noreferrer">{pages.viewSourceLabel} <Code2 size={16} /></a>}
              <a className="button button--quiet" href={gmailComposeUrl(`Hello Adepu — about ${project.title}`, undefined, content.profile.email)} target="_blank" rel="noreferrer">{pages.askLabel} <ArrowUpRight size={15} /></a>
            </div>
          </div>
          <div className="case-visual"><ProjectArtwork project={project} /><span className="case-visual__caption">{project.number} {pages.visualCaptionSuffix}</span></div>
        </div>
        <div className="case-meta-row"><span><small>{pages.metaProjectTypeLabel}</small><b>{project.categoryLabel}</b></span><span><small>{pages.metaTechnologyLabel}</small><b>{project.technologies.slice(0, 3).join(" · ")}</b></span><span><small>{pages.metaCaseStudyLabel}</small><b>{pages.metaCaseStudyValue}</b></span></div>
      </section>

      <section className="case-content page-container">
        <aside className="case-rail">
          <span className="micro-label">{pages.inThisNoteLabel}</span>
          <a href="#overview">{pages.railOverviewLabel}</a>
          <a href="#features">{pages.railFeaturesLabel}</a>
          <a href="#skills">{pages.railSkillsLabel}</a>
          <a href="#next-step">{pages.railNextLabel}</a>
          <span className="case-rail__source">{pages.railNote}</span>
        </aside>
        <article className="case-article">
          <section className="case-section" id="overview"><span className="case-section__number">01</span><div><p className="section-kicker">{pages.overviewKicker}</p><h2>{pages.overviewTitle}</h2><p>{project.overview}</p></div></section>
          <section className="case-section" id="features"><span className="case-section__number">02</span><div><p className="section-kicker">{pages.featuresKicker}</p><h2>{pages.featuresTitle}</h2><ul className="feature-list">{project.features.map((feature, index) => <li key={feature}><span>{String(index + 1).padStart(2, "0")}</span><p>{feature}</p></li>)}</ul></div></section>
          <section className="case-section" id="skills"><span className="case-section__number">03</span><div><p className="section-kicker">{pages.skillsKicker}</p><h2>{pages.skillsTitle}</h2><p className="case-section__lead">{pages.skillsLead}</p><div className="case-skill-list">{project.skills.map((skill) => <span key={skill}><span className="case-skill-name"><SkillIcon name={skill} size={16} />{skill}</span><i aria-hidden="true">↗</i></span>)}</div><h3 className="case-subheading">{pages.technologyTitle}</h3><div className="tag-list tag-list--large">{project.technologies.map((technology) => <SkillTag key={technology} name={technology} iconSize={17} />)}</div></div></section>
          <section className="case-next" id="next-step"><ArrowUpRight className="case-next__mark" size={22} strokeWidth={1.5} aria-hidden="true" /><p className="section-kicker">{pages.nextKicker}</p><h2>{pages.nextTitle}</h2><p>{project.furtherDirection}</p></section>
        </article>
      </section>

      <nav className="case-pagination page-container" aria-label="Other project notes">
        {previous ? <Link href={`/works/${previous.slug}`} className="case-pagination__link case-pagination__link--previous"><span><ArrowLeft size={15} /> {pages.previousLabel}</span><b>{previous.title}</b></Link> : <span />}
        <Link href="/works" className="case-pagination__all">{pages.allProjectsLabel} <ArrowUpRight size={15} /></Link>
        {next ? <Link href={`/works/${next.slug}`} className="case-pagination__link case-pagination__link--next"><span>{pages.nextLabel} <ArrowRight size={15} /></span><b>{next.title}</b></Link> : <span />}
      </nav>
    </SiteLayout>
  );
}
