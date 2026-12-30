import { z } from "zod";
import { adminProcedure, publicProcedure, router } from "./_core/trpc.js";
import { getPortfolioContent, savePortfolioContent } from "./portfolioContent.js";
import { portfolioContentSchemaWithPages as portfolioContentSchema } from "./portfolioSchema.js";

function normalizeProjectImage(value?: string | null): string | undefined {
  const imageUrl = value?.trim();
  if (!imageUrl) return undefined;
  if (/^https:\/\//i.test(imageUrl) || imageUrl.startsWith("/images/projects/")) return imageUrl;
  return undefined;
}

function normalize(content: z.infer<typeof portfolioContentSchema>) {
  return {
    ...content,
    projects: content.projects.map((project, index) => ({
      ...project,
      number: project.number?.trim() ? project.number : String(index + 1).padStart(2, "0"),
      source: project.source?.trim() ? project.source.trim() : undefined,
      demo: project.demo?.trim() ? project.demo.trim() : undefined,
      imageUrl: normalizeProjectImage(project.imageUrl),
    })),
    profile: {
      ...content.profile,
      github: content.profile.github?.trim() ?? "",
      linkedin: content.profile.linkedin?.trim() ?? "",
    },
  };
}

export const portfolioRouter = router({
  get: publicProcedure.query(async () => normalize(await getPortfolioContent())),
  save: adminProcedure
    .input(portfolioContentSchema)
    .mutation(async ({ input }) => {
      const content = normalize(input);
      await savePortfolioContent(content);
      return { success: true as const, updatedAt: new Date().toISOString() };
    }),
});