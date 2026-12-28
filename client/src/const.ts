import { OAUTH_STATE_COOKIE, encodeOAuthState } from "@shared/const";

export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

// Standalone build: Manus OAuth login is disabled.
// The admin panel uses its own email/password sign-in (Better Auth),
// independent of any Manus account. These helpers are kept only so legacy
// template components compile; startLogin intentionally does nothing useful.
export const loginError = () => {
  return new URLSearchParams(window.location.search).get("login_error");
};

export const loginErrorMessage = () => null;

export const startLogin = (_provider?: "manus" | "google" | "microsoft" | "github") => {
  void OAUTH_STATE_COOKIE;
  void encodeOAuthState;
  window.location.href = "/owner-access";
};
