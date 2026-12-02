import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Extracted strike price when available */
export type StrikePrice = number;

export const strikePriceSchema: Schema<StrikePrice> = s.of<StrikePrice>(s.union([s.float64()]));
