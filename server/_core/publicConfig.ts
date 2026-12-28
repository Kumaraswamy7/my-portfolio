// Standalone: no platform values are sent to the browser.
// Kept so legacy components that read window.__MANUS_CONFIG__ (e.g. Map.tsx)
// keep working — all fields are empty standalone, so those features stay off.
export function publicPlatformConfig(_env: NodeJS.ProcessEnv = process.env) {
  return {
    projectId: "",
    oauthPortalUrl: "",
    apiUrl: "",
    apiBrowserKey: "",
  };
}

export function publicPlatformScript(env: NodeJS.ProcessEnv = process.env): string {
  const json = JSON.stringify(publicPlatformConfig(env)).replaceAll("<", "\\u003c");
  return `window.__MANUS_CONFIG__=${json};`;
}
