import { eq } from "drizzle-orm";
import { portfolioContent } from "../drizzle/schema.js";
import type { PortfolioContent } from "../shared/portfolio.js";
import { getDb } from "./db.js";
import { defaultPortfolioContent } from "./portfolioDefaults.js";
import { mergePageDefaults } from "../shared/defaultPages.js";

const DOC_KEY = "main";

function withDefaultPages(content: PortfolioContent): PortfolioContent {
  return { ...content, pages: mergePageDefaults(content.pages) };
}

function parseContent(raw: string): PortfolioContent | null {
  try {
    const parsed = JSON.parse(raw) as PortfolioContent;
    if (!parsed || !parsed.profile || !Array.isArray(parsed.projects) || !Array.isArray(parsed.skillGroups)) {
      return null;
    }
    return withDefaultPages(parsed);
  } catch {
    return null;
  }
}

/**
 * Returns the editable portfolio document. On first use the row is seeded
 * from the built-in defaults; afterwards owner edits are preserved.
 * Falls back to defaults when the database is unavailable so the public
 * site never renders blank.
 */
export async function getPortfolioContent(): Promise<PortfolioContent> {
  const db = await getDb();
  if (!db) return defaultPortfolioContent;

  try {
    const rows = await db
      .select()
      .from(portfolioContent)
      .where(eq(portfolioContent.docKey, DOC_KEY))
      .limit(1);

    if (rows.length > 0) {
      return parseContent(rows[0].data) ?? defaultPortfolioContent;
    }

    await db.insert(portfolioContent).values({
      docKey: DOC_KEY,
      data: JSON.stringify(defaultPortfolioContent),
    });
    return defaultPortfolioContent;
  } catch (error) {
    console.warn("[PortfolioContent] Read failed, using defaults:", (error as Error).message);
    return defaultPortfolioContent;
  }
}

/** Persists an admin-saved content document (insert or update). */
export async function savePortfolioContent(content: PortfolioContent): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  const data = JSON.stringify(content);
  await db
    .insert(portfolioContent)
    .values({ docKey: DOC_KEY, data })
    .onDuplicateKeyUpdate({ set: { data } });
}
