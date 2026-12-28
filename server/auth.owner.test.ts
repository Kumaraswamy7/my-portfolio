import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import { getDb } from "./db";
import { account, session, user as authUsers, verification } from "../drizzle/schema";
import { auth, OWNER_USER_ID } from "./_core/auth";
import { createContext } from "./_core/context";
import { appRouter } from "./routers";

/**
 * Owner-only email/password auth. These tests must run against an isolated
 * database (manus-webdev-test): the first sign-up claims the single admin
 * account, so they would lock out the real owner on the shared DB.
 * They are skipped unless MANUS_WEBDEV_TEST_ACTIVE=1.
 */
const describeIfIsolated = process.env.MANUS_WEBDEV_TEST_ACTIVE === "1" ? describe : describe.skip;

const OWNER_EMAIL = "owner-test@example.com";
const OWNER_PASSWORD = "owner-test-password-1";
const SECOND_EMAIL = "second-test@example.com";
const SECOND_PASSWORD = "second-test-password-1";
const RACE_A_EMAIL = "race-a-test@example.com";
const RACE_A_PASSWORD = "race-a-test-password-1";
const RACE_B_EMAIL = "race-b-test@example.com";
const RACE_B_PASSWORD = "race-b-test-password-1";

function headersWithCookie(cookie: string): Headers {
  return new Headers({ cookie, "content-type": "application/json", host: "localhost", origin: "http://localhost" });
}

const REQUEST_HEADERS = new Headers({ host: "localhost", origin: "http://localhost", "content-type": "application/json" });

type SignUpOutcome =
  | { ok: true; status: number; cookie: string; userId: string }
  | { ok: false; status: number; message: string };

async function signUp(email: string, password: string, name: string): Promise<SignUpOutcome> {
  try {
    const result = await auth.api.signUpEmail({
      body: { name, email, password },
      headers: REQUEST_HEADERS,
      asResponse: true,
    });
    if (result.status >= 200 && result.status < 300) {
      const setCookie = result.headers.get("set-cookie") ?? "";
      const body = (await result.json().catch(() => ({}))) as { user?: { id?: string } };
      return { ok: true, status: result.status, cookie: setCookie.split(";")[0], userId: body.user?.id ?? "" };
    }
    const body = (await result.json().catch(() => ({}))) as { message?: string };
    return { ok: false, status: result.status, message: body.message ?? "" };
  } catch (error) {
    const err = error as { status?: unknown; statusCode?: unknown };
    const status =
      typeof err.status === "number"
        ? err.status
        : typeof err.statusCode === "number"
          ? err.statusCode
          : err.status === "FORBIDDEN"
            ? 403
            : 500;
    return { ok: false, status, message: (error as Error).message ?? "" };
  }
}

async function resetAuthTables(): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable in isolated test run");
  await db.delete(session);
  await db.delete(account);
  await db.delete(verification);
  await db.delete(authUsers);
}

describeIfIsolated("owner-only email/password auth", () => {
  let ownerCookie = "";
  let ownerId = "";

  beforeAll(async () => {
    // Start from a clean auth slate (isolated DB only).
    await resetAuthTables();
  });

  afterAll(async () => {
    await resetAuthTables();
  });

  it("creates the first account as admin and signs in", async () => {
    const result = await auth.api.signUpEmail({
      body: { name: "Test Owner", email: OWNER_EMAIL, password: OWNER_PASSWORD },
      headers: REQUEST_HEADERS,
      asResponse: true,
    });
    expect(result.status).toBe(200);
    const setCookie = result.headers.get("set-cookie") ?? "";
    expect(setCookie).toContain("better-auth.session_token");
    ownerCookie = setCookie.split(";")[0];

    const body = (await result.json()) as { user?: { id?: string; role?: string } };
    ownerId = body.user?.id ?? "";
    expect(ownerId).toBeTruthy();
    // The atomic claim: the first account carries the fixed owner ID.
    expect(ownerId).toBe(OWNER_USER_ID);

    const db = await getDb();
    if (!db) throw new Error("Database unavailable");
    const rows = await db.select().from(authUsers).where(eq(authUsers.id, ownerId));
    expect(rows[0]?.role).toBe("admin");
  });

  it("rejects a second sign-up once the owner exists", async () => {
    const outcome = await signUp(SECOND_EMAIL, SECOND_PASSWORD, "Second");
    expect(outcome.ok).toBe(false);
    if (!outcome.ok) {
      expect(outcome.status).toBeGreaterThanOrEqual(400);
      expect(outcome.message).toMatch(/already exists|sign in/i);
    }

    const db = await getDb();
    if (!db) throw new Error("Database unavailable");
    const rows = await db.select().from(authUsers).where(eq(authUsers.email, SECOND_EMAIL));
    expect(rows).toHaveLength(0);
  });

  it("signs the owner back in with email/password", async () => {
    const result = await auth.api.signInEmail({
      body: { email: OWNER_EMAIL, password: OWNER_PASSWORD },
      headers: REQUEST_HEADERS,
      asResponse: true,
    });
    expect(result.status).toBe(200);
    const setCookie = result.headers.get("set-cookie") ?? "";
    expect(setCookie).toContain("better-auth.session_token");
    ownerCookie = setCookie.split(";")[0];
  });

  it("maps the session to an admin context and allows the admin save", async () => {
    const headers = headersWithCookie(ownerCookie);
    const sessionResult = await auth.api.getSession({ headers });
    expect(sessionResult?.user?.role).toBe("admin");

    const ctx = await createContext({
      req: { headers: Object.fromEntries(headers.entries()) } as never,
      res: {} as never,
    });
    expect(ctx.user?.role).toBe("admin");

    const caller = appRouter.createCaller(ctx);
    const me = await caller.auth.me();
    expect(me?.role).toBe("admin");
    const setup = await caller.auth.setupNeeded();
    expect(setup.needed).toBe(false);
  });

  it("admits exactly one winner when two first sign-ups race", async () => {
    // Fresh slate, then fire both first sign-ups at the same instant.
    // Both pass the count check, but the fixed owner primary key admits
    // exactly one INSERT; the loser must end up with no account, no
    // credential, no session, and no way to sign in.
    await resetAuthTables();

    const outcomes = await Promise.all([
      signUp(RACE_A_EMAIL, RACE_A_PASSWORD, "Race A"),
      signUp(RACE_B_EMAIL, RACE_B_PASSWORD, "Race B"),
    ]);
    const winners = outcomes.filter((o) => o.ok);
    const losers = outcomes.filter((o) => !o.ok);
    expect(winners).toHaveLength(1);
    expect(losers).toHaveLength(1);

    const winner = winners[0];
    if (!winner.ok) throw new Error("unreachable");
    expect(winner.userId).toBe(OWNER_USER_ID);
    expect(winner.cookie).toContain("better-auth.session_token");

    const loserEmail = outcomes[0].ok ? RACE_B_EMAIL : RACE_A_EMAIL;
    const loserPassword = outcomes[0].ok ? RACE_B_PASSWORD : RACE_A_PASSWORD;

    const db = await getDb();
    if (!db) throw new Error("Database unavailable");
    const allUsers = await db.select().from(authUsers);
    expect(allUsers).toHaveLength(1);
    expect(allUsers[0]?.id).toBe(OWNER_USER_ID);
    expect(allUsers[0]?.role).toBe("admin");

    const loserRows = await db.select().from(authUsers).where(eq(authUsers.email, loserEmail));
    expect(loserRows).toHaveLength(0);
    const loserAccounts = await db.select().from(account).where(eq(account.accountId, loserEmail));
    expect(loserAccounts).toHaveLength(0);

    // The winner's session cookie maps to an admin context.
    const winnerHeaders = headersWithCookie(winner.cookie);
    const winnerSession = await auth.api.getSession({ headers: winnerHeaders });
    expect(winnerSession?.user?.id).toBe(OWNER_USER_ID);
    expect(winnerSession?.user?.role).toBe("admin");

    // The loser cannot sign in with the credentials it submitted.
    const loserSignIn = await auth.api.signInEmail({
      body: { email: loserEmail, password: loserPassword },
      headers: REQUEST_HEADERS,
      asResponse: true,
    });
    expect(loserSignIn.status).toBeGreaterThanOrEqual(400);

    // And a later sequential sign-up is still closed.
    const late = await signUp(SECOND_EMAIL, SECOND_PASSWORD, "Late");
    expect(late.ok).toBe(false);
  });

  it("resets the password via a token and revokes existing sessions", async () => {
    await resetAuthTables();
    const created = await signUp(OWNER_EMAIL, OWNER_PASSWORD, "Reset Owner");
    expect(created.ok).toBe(true);
    if (!created.ok) throw new Error("unreachable");
    const preResetCookie = created.cookie;

    // Request a reset. Without mail secrets the mailer logs and skips
    // sending, but Better Auth still stores the token — which is exactly
    // what the emailed link carries.
    const request = await auth.api.requestPasswordReset({
      body: { email: OWNER_EMAIL, redirectTo: "http://localhost/owner-access/reset-password" },
      headers: REQUEST_HEADERS,
      asResponse: true,
    });
    expect(request.status).toBe(200);

    const db = await getDb();
    if (!db) throw new Error("Database unavailable");
    const tokens = await db.select().from(verification);
    const resetRows = tokens.filter((t) => t.identifier.startsWith("reset-password:"));
    expect(resetRows).toHaveLength(1);
    const token = resetRows[0].identifier.slice("reset-password:".length);
    expect(token.length).toBeGreaterThan(10);

    // A wrong/short password is rejected and does not consume the token.
    let shortStatus = 0;
    try {
      const short = await auth.api.resetPassword({
        body: { newPassword: "short", token },
        headers: REQUEST_HEADERS,
        asResponse: true,
      });
      shortStatus = short.status;
    } catch (error) {
      const err = error as { statusCode?: unknown };
      shortStatus = typeof err.statusCode === "number" ? err.statusCode : 500;
    }
    expect(shortStatus).toBeGreaterThanOrEqual(400);

    const NEW_PASSWORD = "owner-new-password-2";
    const reset = await auth.api.resetPassword({
      body: { newPassword: NEW_PASSWORD, token },
      headers: REQUEST_HEADERS,
      asResponse: true,
    });
    expect(reset.status).toBe(200);

    // Token is single-use.
    const replay = await auth.api.resetPassword({
      body: { newPassword: "owner-replay-password-3", token },
      headers: REQUEST_HEADERS,
      asResponse: true,
    }).catch((error: unknown) => error as { status?: unknown; statusCode?: unknown });
    const replayStatus =
      typeof (replay as { status?: unknown }).status === "number"
        ? ((replay as { status: number }).status)
        : typeof (replay as { statusCode?: unknown }).statusCode === "number"
          ? ((replay as { statusCode: number }).statusCode)
          : 500;
    expect(replayStatus).toBeGreaterThanOrEqual(400);

    // All pre-reset sessions are revoked.
    const stale = await auth.api.getSession({ headers: headersWithCookie(preResetCookie) });
    expect(stale).toBeNull();

    // Old password no longer works; the new one does and maps to admin.
    const oldSignIn = await auth.api.signInEmail({
      body: { email: OWNER_EMAIL, password: OWNER_PASSWORD },
      headers: REQUEST_HEADERS,
      asResponse: true,
    });
    expect(oldSignIn.status).toBeGreaterThanOrEqual(400);

    const newSignIn = await auth.api.signInEmail({
      body: { email: OWNER_EMAIL, password: NEW_PASSWORD },
      headers: REQUEST_HEADERS,
      asResponse: true,
    });
    expect(newSignIn.status).toBe(200);
    const newCookie = (newSignIn.headers.get("set-cookie") ?? "").split(";")[0];
    const sessionResult = await auth.api.getSession({ headers: headersWithCookie(newCookie) });
    expect(sessionResult?.user?.role).toBe("admin");
  });

  it("answers reset requests identically for unknown emails", async () => {
    const request = await auth.api.requestPasswordReset({
      body: { email: "nobody-test@example.com", redirectTo: "http://localhost/owner-access/reset-password" },
      headers: REQUEST_HEADERS,
      asResponse: true,
    });
    expect(request.status).toBe(200);
    const body = (await request.json()) as { status?: boolean };
    expect(body.status).toBe(true);
  });
});
