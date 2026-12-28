import { describe, expect, it } from "vitest";
import fs from "node:fs/promises";
import path from "node:path";
import { storageGet, storageGetSignedUrl, storagePutPrivate, storagePutPublic } from "./storage";
import { publicPlatformConfig, publicPlatformScript } from "./_core/publicConfig";

// Standalone tests: local-disk storage + empty platform config (no Manus).
describe("standalone local storage", () => {
  it("stores public files under uploads/ and returns /uploads URL", async () => {
    const pub = await storagePutPublic("avatars/a.png", "ok", "image/png");
    expect(pub.key).toMatch(/^public\/avatars\/a_[0-9a-f]{8}\.png$/);
    expect(pub.url).toBe(`/uploads/${pub.key}`);
    const onDisk = await fs.readFile(path.join(process.cwd(), "uploads", pub.key), "utf-8");
    expect(onDisk).toBe("ok");
  });

  it("stores private files locally and signed URL is the local path", async () => {
    const priv = await storagePutPrivate("invoices/inv.pdf", "secret", "application/pdf");
    expect(priv.key).toMatch(/^private\/invoices\/inv_[0-9a-f]{8}\.pdf$/);
    expect("url" in priv).toBe(false);
    await expect(storageGetSignedUrl(priv.key, 300)).resolves.toBe(`/uploads/${priv.key}`);
    await expect(storageGet(priv.key)).resolves.toEqual({ key: priv.key, url: `/uploads/${priv.key}` });
  });

  it("platform config is empty standalone and leaks no env values", () => {
    expect(publicPlatformConfig({ MANUS_API_KEY: "should-not-leak" } as NodeJS.ProcessEnv)).toEqual({
      projectId: "",
      oauthPortalUrl: "",
      apiUrl: "",
      apiBrowserKey: "",
    });
    expect(publicPlatformScript({ MANUS_API_KEY: "should-not-leak" } as NodeJS.ProcessEnv)).not.toContain("should-not-leak");
  });
});
