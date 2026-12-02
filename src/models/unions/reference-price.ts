import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Stock reference price attached during scrape when needed for range-ladder classification */
export type ReferencePrice = number;

export const referencePriceSchema: Schema<ReferencePrice> = s.of<ReferencePrice>(s.union([s.float64()]));
