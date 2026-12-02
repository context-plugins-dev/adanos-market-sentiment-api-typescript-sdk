import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** ISO timestamp of last completed scrape cycle */
export type LastScrape3 = string;

export const lastScrape3Schema: Schema<LastScrape3> = s.of<LastScrape3>(s.union([s.string()]));
