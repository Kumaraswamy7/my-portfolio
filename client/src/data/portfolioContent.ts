import type { PortfolioContent } from "../../../shared/portfolio";
import { defaultPages, mergePageDefaults } from "../../../shared/defaultPages";
import { trpc } from "../lib/trpc";
import { projects as defaultProjects, skillGroups as defaultSkillGroups } from "./projects";
import { email as defaultEmail, phoneDisplay as defaultPhoneDisplay, phoneHref as defaultPhoneHref, socials as defaultSocials } from "./contact";

export const defaultContent: PortfolioContent = {
  profile: {
    name: "Adepu Kumaraswamy",
    roleLine: "B.Tech CSE student",
    heroLine1: "Software for *real needs.*",
    heroLine2: "Built with curiosity.",
    heroIntro:
      "I’m learning full-stack development and exploring AI, with a focus on practical software people can use.",
    location: "Hyderabad, India",
    email: defaultEmail,
    phoneDisplay: defaultPhoneDisplay,
    phoneHref: defaultPhoneHref,
    github: defaultSocials.github,
    linkedin: defaultSocials.linkedin,

    resumeUrl: "/Adepu-Kumaraswamy-Resume.pdf",
  },
  projects: defaultProjects,
  skillGroups: defaultSkillGroups,
  pages: defaultPages,
};

/**
 * Loads the admin-managed portfolio content. Returns the built-in defaults
 * while loading, on error, or when the API is unreachable (e.g. a
 * static-only deployment), so pages never render blank. Once the server
 * responds, admin edits appear automatically.
 */
export function usePortfolioContent(): PortfolioContent {
  const query = trpc.portfolio.get.useQuery(undefined, {
    staleTime: 60_000,
    retry: 1,
  });
  if (!query.data) return defaultContent;
  return { ...query.data, pages: mergePageDefaults(query.data.pages) };
}
