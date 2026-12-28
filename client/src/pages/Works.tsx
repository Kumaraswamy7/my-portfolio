import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import ProjectCard from "../components/ProjectCard";
import SiteLayout from "../components/SiteLayout";
import RichTitle from "../components/RichTitle";
import { gmailComposeUrl } from "../data/contact";
import { usePortfolioContent } from "../data/portfolioContent";
import type { ProjectCategory } from "../data/projects";

type FeaturedFilter = "all" | Exclude<ProjectCategory, "mini">;



export default function Works() {
  const content = usePortfolioContent();
  const pages = content.pages.works;
  const featuredProjects = content.projects.filter((p) => p.tier === "featured");
  const miniProjects = content.projects.filter((p) => p.tier === "mini");
  const filters: { id: FeaturedFilter; label: string }[] = [
    { id: "all", label: pages.filterAllLabel },
    { id: "interactive", label: pages.filterInteractiveLabel },
    { id: "web", label: pages.filterWebLabel },
    { id: "game", label: pages.filterGamesLabel },
  ];
  const [activeFilter, setActiveFilter] = useState<FeaturedFilter>("all");
  const visibleFeatured = featuredProjects.filter(
    (project) => activeFilter === "all" || project.category === activeFilter,
  );

  return (
    <SiteLayout
      title="Works — Adepu Kumaraswamy"
      description="Browse Adepu Kumaraswamy's project case studies — interactive React applications, API-connected web projects, and a shelf of mini React builds from his learning journey."
    >
      <section className="page-container page-intro works-intro" aria-labelledby="works-title">
        <p className="eyebrow"><span className="eyebrow-dot" /> {pages.eyebrow}</p>
        <h1 id="works-title"><RichTitle text={pages.title} fallback="Work worth *looking into.*" /></h1>
        <div className="page-intro__bottom">
          <p>{pages.intro}</p>
          <span className="intro-side-note"><b>{String(featuredProjects.length).padStart(2, "0")}</b> {pages.introSideFeaturedLabel}<br /><small>{pages.introSideMiniLabel}</small></span>
        </div>
      </section>

      <section className="works-content page-container" aria-label="Featured projects">
        <div className="works-toolbar">
          <span className="works-count" aria-live="polite">{String(visibleFeatured.length).padStart(2, "0")} / {String(featuredProjects.length).padStart(2, "0")} {pages.featuredCountLabel}</span>
          <div className="works-filters" role="group" aria-label="Filter featured projects by type">
            {filters.map((filter) => {
              const count = filter.id === "all" ? featuredProjects.length : featuredProjects.filter((project) => project.category === filter.id).length;
              return <button key={filter.id} type="button" aria-pressed={activeFilter === filter.id} className={activeFilter === filter.id ? "filter-button is-active" : "filter-button"} onClick={() => setActiveFilter(filter.id)}>{filter.label}<span>{String(count).padStart(2, "0")}</span></button>;
            })}
          </div>
        </div>
        <div className="project-grid project-grid--all" aria-live="polite">
          {visibleFeatured.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>

      <section className="mini-projects page-container" id="mini-projects" aria-labelledby="mini-projects-title">
        <div className="section-heading">
          <div>
            <p className="section-kicker"><span>02</span> {pages.miniKicker}</p>
            <h2 id="mini-projects-title"><RichTitle text={pages.miniTitle} fallback="Small builds, *steady practice.*" /></h2>
          </div>
          <p className="section-heading__aside">{pages.miniAside}</p>
        </div>
        <div className="project-grid project-grid--mini">
          {miniProjects.map((project) => <ProjectCard key={project.slug} project={project} compact />)}
        </div>
        <div className="works-endnote"><ArrowUpRight className="endnote-spark" size={18} aria-hidden="true" /><p>{pages.endnoteText}</p><Link className="text-link" href="/about">{pages.readStoryLabel} <ArrowRight size={16} /></Link></div>
      </section>

      <section className="works-cta page-container"><div><span className="micro-label">{pages.ctaKicker}</span><h2><RichTitle text={pages.ctaTitle} fallback="Let’s talk about *what comes next.*" /></h2></div><a className="button button--coral" href={gmailComposeUrl(undefined, undefined, content.profile.email)} target="_blank" rel="noreferrer">{pages.contactMeLabel} <ArrowUpRight size={16} /></a></section>
    </SiteLayout>
  );
}
