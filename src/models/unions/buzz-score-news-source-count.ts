import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Contributor-level buzz score for this source in the selected period */
export type BuzzScoreNewsSourceCount = number;

export const buzzScoreNewsSourceCountInternalSchema: Schema<BuzzScoreNewsSourceCount> =
  s.of<BuzzScoreNewsSourceCount>(s.union([s.float64()]));

export const buzzScoreNewsSourceCountSchema: Schema<BuzzScoreNewsSourceCount> = s.lazySchema(() =>
  s.of<BuzzScoreNewsSourceCount>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
