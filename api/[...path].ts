import { createApiApp } from "../server/app";

// Vercel routes /api/* through this Express function. The same app is used
// by the local server so auth and tRPC behavior stay identical.
export default createApiApp();
