import express, { type Request, type Response } from "express";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./_core/auth";
import { createContext } from "./_core/context";
import { appRouter } from "./routers";

/** Shared API app for the local Node server and the Vercel function. */
export function createApiApp() {
  const app = express();

  // Better Auth must receive the raw request body before express.json().
  app.all("/api/auth/*", toNodeHandler(auth));
  app.use(express.json({ limit: "1mb" }));
  app.get("/api/health", (_req: Request, res: Response) => {
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ status: "ok" }));
  });
  app.use("/api/trpc", createExpressMiddleware({ router: appRouter, createContext }));

  return app;
}
