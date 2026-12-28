import { ArrowRight, ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import { usePortfolioContent } from "../data/portfolioContent";
import type { PortfolioProject } from "../data/projects";
import ProjectArtwork from "./ProjectArtwork";
import SkillTag from "./SkillTag";

type ProjectCardProps = {
  project: PortfolioProject;
  compact?: boolean;
};

export default function ProjectCard({ project, compact = false }: ProjectCardProps) {
  const content = usePortfolioContent();
  const cardText = content.pages.projectCard;
  const caseHref = `/works/${project.slug}`;
  const totalLabel = String(content.projects.length).padStart(2, "0");

  return (
    <article className={`project-card${compact ? " project-card--compact" : ""}`}>
      <Link className="project-card__visual" href={caseHref} aria-label={`Read the ${project.title} case study`}>
        <ProjectArtwork project={project} />
        <span className="project-card__index">{project.number} / {totalLabel}</span>
        {project.demo && <span className="project-card__live-tag"><span className="live-dot" /> {cardText.liveSiteLabel}</span>}
        <span className="project-card__visual-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
      </Link>
      <div className="project-card__body">
        <div className="project-card__meta"><span>{project.categoryLabel}</span><span>{project.number}</span></div>
        <div className="project-card__title-row">
          <h3><Link href={caseHref}>{project.title}</Link></h3>
          <Link className="project-card__open" href={caseHref} aria-label={`Open ${project.title} case study`}><ArrowRight size={17} /></Link>
        </div>
        <p>{project.summary}</p>
        <div className="tag-list" aria-label="Technologies used">
          {project.technologies.slice(0, compact ? 3 : 4).map((technology) => <SkillTag key={technology} name={technology} />)}
        </div>
        <div className="project-card__links">
          <Link className="project-card__case-link" href={caseHref}>{cardText.readCaseStudyLabel} <ArrowRight size={15} /></Link>
          {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`Visit the live ${project.title} website in a new tab`}>{cardText.visitLiveSiteLabel} <ExternalLink size={14} /></a>}
          {project.source && <a href={project.source} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} source code in a new tab`}>{cardText.sourceLabel} <Code2 size={14} /></a>}
        </div>
      </div>
    </article>
  );
}
