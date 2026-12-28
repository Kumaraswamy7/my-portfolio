import { signOut, useSession } from "@/lib/authClient";
import { useCallback, useState } from "react";

type UseAuthOptions = {
  redirectOnUnauthenticated?: boolean;
  redirectPath?: string;
};

/**
 * Owner session via Better Auth (email/password). The owner signs in with
 * the account created at /owner-access, from any browser.
 */
export function useAuth(_options?: UseAuthOptions) {
  const { data, isPending, refetch } = useSession();
  const [signingOut, setSigningOut] = useState(false);

  const user = data?.user
    ? {
        id: data.user.id,
        email: data.user.email,
        name: data.user.name,
        // Server is authoritative: a missing role means a plain user, never admin.
        role: (data.user as { role?: string }).role ?? "user",
      }
    : null;

  const logout = useCallback(async () => {
    setSigningOut(true);
    try {
      await signOut();
      await refetch();
    } finally {
      setSigningOut(false);
    }
  }, [refetch]);

  return {
    user,
    loading: isPending || signingOut,
    error: null,
    isAuthenticated: Boolean(user),
    refresh: refetch,
    logout,
  };
}
