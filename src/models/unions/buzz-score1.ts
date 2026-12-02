import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Buzz score for this date (0-100); null until the day is aggregated, while the activity fields are
 * already filled
 */
export type BuzzScore1 = number;

export const buzzScore1InternalSchema: Schema<BuzzScore1> = s.of<BuzzScore1>(s.union([s.float64()]));

export const buzzScore1Schema: Schema<BuzzScore1> = s.lazySchema(() =>
  s.of<BuzzScore1>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
