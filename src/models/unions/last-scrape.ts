import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** ISO timestamp of last scrape */
export type LastScrape = string;

export const lastScrapeSchema: Schema<LastScrape> = s.of<LastScrape>(s.union([s.string()]));
