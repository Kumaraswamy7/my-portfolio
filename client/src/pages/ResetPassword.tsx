import { useState } from "react";
import { Check, Loader2, Lock, LogIn } from "lucide-react";
import { Link, useLocation } from "wouter";
import { resetPassword } from "../lib/authClient";

/**
 * Landing page for the password-reset email link.
 *
 * Better Auth's `/api/auth/reset-password/:token` callback validates the
 * token and redirects here as `/owner-access/reset-password?token=…&callbackURL=…`.
 * Submitting the form calls Better Auth's `POST /reset-password`, which
 * sets the new password, consumes the token, and revokes all sessions.
 */
export default function ResetPassword() {
  const [location] = useLocation();
  const query = new URLSearchParams(location.split("?")[1] ?? "");
  const browserQuery = new URLSearchParams(window.location.search);
  const token = query.get("token") ?? browserQuery.get("token") ?? "";
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 10) {
      setError("Use at least 10 characters for your new password.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("The two passwords do not match.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const result = await resetPassword({ newPassword, token });
      if (result.error) {
        setError("This reset link is invalid or has expired. Request a new one from the sign-in page.");
        return;
      }
      setDone(true);
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="admin-shell">
      <section className="admin-gate">
        <span className="admin-gate__icon"><Lock size={22} /></span>
        <p className="section-kicker"><Lock size={13} aria-hidden="true" /> OWNER ACCESS</p>
        {done ? (
          <>
            <h1>Password<br />updated<em>.</em></h1>
            <p>
              Your admin password has been changed, and every older sign-in has been signed out.
              Sign in with your new password.
            </p>
            <Link className="button button--dark" href="/owner-access"><Check size={16} /> Go to sign in</Link>
          </>
        ) : !token ? (
          <>
            <h1>Reset link<br />missing<em>.</em></h1>
            <p>
              This page needs the reset link from your email. Open the most recent
              “Reset your portfolio admin password” email and tap its link, or request a
              fresh one from the sign-in page.
            </p>
            <Link className="button button--dark" href="/owner-access"><LogIn size={16} /> Back to sign in</Link>
          </>
        ) : (
          <>
            <h1>Choose a new<br /><em>password.</em></h1>
            <p>Set a new password for the portfolio admin panel. All existing sign-ins will be signed out.</p>
            <form className="admin-gate__form" onSubmit={submit}>
              <label className="admin-field admin-field--full">
                <span>New password</span>
                <input
                  type="password"
                  required
                  minLength={10}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  autoComplete="new-password"
                  placeholder="At least 10 characters"
                />
              </label>
              <label className="admin-field admin-field--full">
                <span>Confirm new password</span>
                <input
                  type="password"
                  required
                  minLength={10}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                />
              </label>
              {error ? <p className="admin-gate__error" role="alert">{error}</p> : null}
              <button type="submit" className="button button--dark" disabled={busy}>
                {busy ? <Loader2 className="spin" size={16} /> : <Lock size={16} />}
                Set new password
              </button>
            </form>
          </>
        )}
        <Link className="text-link" href="/owner-access">← Back to sign in</Link>
      </section>
    </main>
  );
}
