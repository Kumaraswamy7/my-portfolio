import type { CreateExpressContextOptions } from "@trpc/server/adapters/express";
import { fromNodeHeaders } from "better-auth/node";
import type { IncomingMessage } from "node:http";
import { auth } from "./auth.js";

export type AuthenticatedUser = {
  id: string;
  email: string;
  name: string;
  role: string;
};

export type TrpcContext = {
  req: Pick<IncomingMessage, "headers">;
  res: CreateExpressContextOptions["res"];
  user: AuthenticatedUser | null;
};

export async function createContext(
  opts: CreateExpressContextOptions
): Promise<TrpcContext> {
  let user: AuthenticatedUser | null = null;
  // Express requests are Node IncomingMessages at runtime. Keep this narrow
  // cast here so differing Express ambient types cannot erase Node headers.
  const request = opts.req as unknown as IncomingMessage;

  try {
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(request.headers),
    });
    if (session?.user) {
      user = {
        id: session.user.id,
        email: session.user.email,
        name: session.user.name,
        role: session.user.role ?? "user",
      };
    }
  } catch {
    // Authentication is optional for public procedures.
    user = null;
  }

  return {
    req: request,
    res: opts.res,
    user,
  };
}
