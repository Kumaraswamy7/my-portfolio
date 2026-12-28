import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import SiteLayout from "../components/SiteLayout";
import RichTitle from "../components/RichTitle";
import { usePortfolioContent } from "../data/portfolioContent";

export default function NotFound() {
  const pages = usePortfolioContent().pages.notFound;
  return (
    <SiteLayout
      title="Page not found — Adepu Kumaraswamy"
      description="The requested page could not be found. Return to the portfolio home page or browse the project index."
    >
      <section className="not-found page-container" aria-labelledby="not-found-title">
        <span className="not-found__code">{pages.code}</span>
        <h1 id="not-found-title"><RichTitle text={pages.title} fallback="This route *isn’t on the map.*" /></h1>
        <p>{pages.text}</p>
        <div><Link className="button button--dark" href="/"><ArrowLeft size={16} /> {pages.backHomeLabel}</Link><Link className="text-link" href="/works">{pages.browseWorksLabel} <ArrowUpRight size={16} /></Link></div>
      </section>
    </SiteLayout>
  );
}
