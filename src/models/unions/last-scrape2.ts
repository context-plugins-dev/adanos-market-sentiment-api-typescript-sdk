import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Last scrape timestamp */
export type LastScrape2 = string;

export const lastScrape2Schema: Schema<LastScrape2> = s.of<LastScrape2>(s.union([s.string()]));
