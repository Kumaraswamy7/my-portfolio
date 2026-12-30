import { APIError, betterAuth, type User } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { count } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "../../drizzle/schema.js";
import { mysqlConnectionOptions } from "../db.js";
import { ENV } from "./env.js";
import { sendPasswordResetEmail } from "./mailer.js";

// Dedicated pool for Better Auth (the app pool in server/db.ts is lazy and
// shared with content reads; auth needs an instance at startup).
const authPool = mysql.createPool({
  ...mysqlConnectionOptions(ENV.databaseUrl),
  connectionLimit: 5,
  maxIdle: 2,
  idleTimeout: 240_000,
});
const authDb = drizzle(authPool);

async function countAuthUsers(): Promise<number> {
  const rows = await authDb.select({ value: count() }).from(schema.user);
  return Number(rows[0]?.value ?? 0);
}

/**
 * Fixed primary key for the single owner account.
 *
 * The `user.create.before` hook assigns this ID to the first account. The
 * `user.id` PRIMARY KEY is then the atomic arbiter between simultaneous
 * first sign-ups: exactly one INSERT can succeed, and the loser fails with
 * a duplicate-key error BEFORE any account row, credential row, or session
 * is created — so the loser can never sign in or reach the admin panel.
 * This replaces the previous count-check + after-hook delete approach,
 * which briefly created a live second account that held a valid session
 * cookie until the cleanup ran. No schema change is needed: the existing
 * `varchar(36)` primary key already enforces the claim.
 */
export const OWNER_USER_ID = "00000000-0000-4000-8000-000000000001";

function isDuplicateKeyError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const err = error as { code?: unknown; errno?: unknown; cause?: { code?: unknown; errno?: unknown } };
  const code = err.code ?? err.cause?.code;
  const errno = err.errno ?? err.cause?.errno;
  // MySQL 1062 ER_DUP_ENTRY (also covers TiDB).
  return code === "ER_DUP_ENTRY" || errno === 1062 || (typeof code === "string" && code.includes("DUPLICATE"));
}

/**
 * Signing secret for session cookies, read from BETTER_AUTH_SECRET in .env
 * Only BETTER_AUTH_SECRET is accepted.
 * Failing fast on a missing/short secret is safer than silently falling
 * back to a known placeholder.
 */
function requireAuthSecret(): string {
  const secret = ENV.cookieSecret;
  if (!secret || secret.length < 32) {
    throw new Error(
      "Better Auth secret is missing or too short. Configure BETTER_AUTH_SECRET in your .env (at least 32 characters) before starting the server.",
    );
  }
  return secret;
}

// Owner-only email/password auth (Better Auth) for /owner-access. The site
// owner creates one account with their own email and password.
//
// Only the FIRST account may ever be created, and it automatically becomes
// the site admin (role "admin"):
//
// - `user.create.before` counts existing users. If any exist, creation is
//   rejected with an APIError. If none exist, the hook assigns the fixed
//   OWNER_USER_ID and rewrites the role to "admin" server-side, so a
//   client-supplied role is never trusted (the `role` additional field also
//   has `input: false`).
// - Two simultaneous first sign-ups both pass the count check, but both
//   INSERTs then carry the same primary key: the database admits exactly
//   one. The loser fails with ER_DUP_ENTRY before any credential or session
//   exists (Better Auth surfaces it as a generic failed-create error; the
//   Admin UI maps a failed first sign-up to an "already exists" message).
//   No cleanup hook is needed.
// - After the owner exists, sign-up is fully closed; sign-in still works.
// - Password reset: Better Auth's request/reset flow is enabled. The
//   emailed link goes through Better Auth's token callback and lands on
//   `/owner-access/reset-password?token=…`, where the owner sets a new password.
//   Mail is sent from the owner's Gmail via an app-password secret (see
//   mailer.ts); without it, reset requests are accepted but no mail is
//   sent and the owner falls back to assistant-assisted reset. Resetting
//   revokes all existing sessions.
export const auth = betterAuth({
  secret: requireAuthSecret(),
  database: drizzleAdapter(authDb, {
    provider: "mysql",
    schema,
  }),
  trustedOrigins: [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    ...(process.env.BETTER_AUTH_URL ? [process.env.BETTER_AUTH_URL] : []),
    ...(process.env.APP_URL ? [process.env.APP_URL] : []),
  ],
    baseURL: {
    allowedHosts: ["*"],
  },  
   advanced: {
    trustedProxyHeaders: true,
    defaultCookieAttributes: ENV.isProduction
      ? { sameSite: "none", secure: true }
      : { sameSite: "lax", secure: false },
  },
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
    autoSignIn: true,
    minPasswordLength: 10,
    maxPasswordLength: 128,
    disableSignUp: false,
    sendResetPassword: async (data: { user: User; url: string; token: string }) => {
      await sendPasswordResetEmail(data);
    },
    resetPasswordTokenExpiresIn: 60 * 60,
    revokeSessionsOnPasswordReset: true,
  },
  session: {
    expiresIn: 60 * 60 * 24 * 30, // 30 days
    updateAge: 60 * 60 * 24, // refresh daily
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "user",
        input: false,
      },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (newUser: User & Record<string, unknown>) => {
          const total = await countAuthUsers();
          if (total > 0) {
            throw new APIError("FORBIDDEN", {
              message: "Admin account already exists. Sign in instead.",
              code: "ADMIN_ACCOUNT_EXISTS",
            });
          }
          // First (and only) account: claim the fixed owner ID so the
          // primary key admits exactly one winner, and grant admin
          // server-side, ignoring anything the client sent.
          return { data: { ...newUser, id: OWNER_USER_ID, role: "admin" } };
        },
      },
    },
  },
  onAPIError: {
    onError: (error: unknown) => {
      // Observability only: a simultaneous first sign-up loses the
      // primary-key claim with ER_DUP_ENTRY. Throwing here cannot change
      // the response (Better Auth logs hook errors), so just record it.
      if (isDuplicateKeyError(error)) {
        console.warn("[auth] Sign-up rejected: owner primary-key claim already taken (concurrent first sign-up).");
      }
    },
  },
});

export type AuthSession = typeof auth.$Infer.Session;
