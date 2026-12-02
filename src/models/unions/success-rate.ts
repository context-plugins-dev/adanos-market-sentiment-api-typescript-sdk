import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Scrape success rate (0.0-1.0) */
export type SuccessRate = number;

export const successRateSchema: Schema<SuccessRate> = s.of<SuccessRate>(s.union([s.float64()]));
