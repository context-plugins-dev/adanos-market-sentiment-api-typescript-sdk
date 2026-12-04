import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Buzz score over the last 7 UTC calendar days */
export type BuzzScoreCryptoSearchSummary = number;

export const buzzScoreCryptoSearchSummaryInternalSchema: Schema<BuzzScoreCryptoSearchSummary> =
  s.of<BuzzScoreCryptoSearchSummary>(s.union([s.float64()]));

export const buzzScoreCryptoSearchSummarySchema: Schema<BuzzScoreCryptoSearchSummary> = s.lazySchema(() =>
  s.of<BuzzScoreCryptoSearchSummary>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
