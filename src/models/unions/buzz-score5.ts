import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Contributor-level buzz score for this subreddit in the selected period */
export type BuzzScore5 = number;

export const buzzScore5InternalSchema: Schema<BuzzScore5> = s.of<BuzzScore5>(s.union([s.float64()]));

export const buzzScore5Schema: Schema<BuzzScore5> = s.lazySchema(() =>
  s.of<BuzzScore5>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
