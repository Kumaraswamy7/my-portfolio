import { fromNodeHeaders } from "better-auth/node";
import { count } from "drizzle-orm";
import { auth } from "./_core/auth";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { portfolioRouter } from "./portfolioRouter";
import { getDb } from "./db";
import { user as authUsers } from "../drizzle/schema";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  portfolio: portfolioRouter,
  auth: router({
    /** True while no owner account exists yet — /owner-access shows the create-account form. */
    setupNeeded: publicProcedure.query(async () => {
      try {
        const db = await getDb();
        if (!db) return { needed: false };
        const rows = await db.select({ value: count() }).from(authUsers);
        return { needed: Number(rows[0]?.value ?? 0) === 0 };
      } catch {
        return { needed: false };
      }
    }),
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(async ({ ctx }) => {
      try {
        await auth.api.signOut({ headers: fromNodeHeaders(ctx.req.headers) });
      } catch {
        // Session may already be gone; logout stays idempotent.
      }
      return { success: true } as const;
    }),
  }),

  // TODO: add feature routers here, e.g.
  // todo: router({
  //   list: protectedProcedure.query(({ ctx }) =>
  //     db.getUserTodos(ctx.user.id)
  //   ),
  // }),
});

export type AppRouter = typeof appRouter;
