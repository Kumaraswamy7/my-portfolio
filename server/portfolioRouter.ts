import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { adminProcedure, publicProcedure, router } from "./_core/trpc";
import { getPortfolioContent, savePortfolioContent } from "./portfolioContent";
import { portfolioContentSchemaWithPages as portfolioContentSchema } from "./portfolioSchema";
import { storagePutPublic } from "./storage";

function normalize(content: z.infer<typeof portfolioContentSchema>) {
  return {
    ...content,
    projects: content.projects.map((p, i) => ({
      ...p,
      number: p.number?.trim() ? p.number : String(i + 1).padStart(2, "0"),
      source: p.source?.trim() ? p.source.trim() : undefined,
      demo: p.demo?.trim() ? p.demo.trim() : undefined,
      imageUrl: p.imageUrl?.trim() ? p.imageUrl.trim() : undefined,
    })),
    profile: {
      ...content.profile,
      github: content.profile.github?.trim() ?? "",
      linkedin: content.profile.linkedin?.trim() ?? "",

    },
  };
}

export const portfolioRouter = router({
  /** Public read used by the portfolio pages. Falls back to built-in defaults. */
  get: publicProcedure.query(async () => getPortfolioContent()),

  /** Admin-only save. Requires sign-in with the site admin role. */
  save: adminProcedure
    .input(portfolioContentSchema)
    .mutation(async ({ input }) => {
      const content = normalize(input);
      await savePortfolioContent(content);
      return { success: true as const, updatedAt: new Date().toISOString() };
    }),

  /** Admin-only image upload for project artwork. Returns the public URL. */
  uploadImage: adminProcedure
    .input(
      z.object({
        fileName: z.string().trim().min(1).max(200),
        contentType: z.string().trim().min(1).max(100),
        dataBase64: z.string().min(1).max(12_000_000),
      }),
    )
    .mutation(async ({ input }) => {
      if (!input.contentType.startsWith("image/")) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Please choose an image file." });
      }
      const buffer = Buffer.from(input.dataBase64, "base64");
      const safeName = input.fileName.replace(/[^a-zA-Z0-9._-]/g, "-");
      try {
        const { url } = await storagePutPublic(`projects/${safeName}`, buffer, input.contentType);
        return { url };
      } catch (error) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: `Image upload failed: ${(error as Error).message}`,
        });
      }
    }),
});
