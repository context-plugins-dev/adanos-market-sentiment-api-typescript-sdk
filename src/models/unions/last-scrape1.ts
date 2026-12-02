import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** ISO timestamp of last scrape (null if never run) */
export type LastScrape1 = string;

export const lastScrape1Schema: Schema<LastScrape1> = s.of<LastScrape1>(s.union([s.string()]));
