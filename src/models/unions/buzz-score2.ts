import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Contributor-level buzz score for this source in the selected period */
export type BuzzScore2 = number;

export const buzzScore2InternalSchema: Schema<BuzzScore2> = s.of<BuzzScore2>(s.union([s.float64()]));

export const buzzScore2Schema: Schema<BuzzScore2> = s.lazySchema(() =>
  s.of<BuzzScore2>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
