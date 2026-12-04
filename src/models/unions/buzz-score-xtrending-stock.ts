import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Buzz score from tweet activity. Components: mentions (20), sentiment (20), quality (10), author
 * diversity (14) and trend (-10 to +20). Asymptotic scaling caps at 100.
 */
export type BuzzScoreXTrendingStock = number;

export const buzzScoreXTrendingStockInternalSchema: Schema<BuzzScoreXTrendingStock> =
  s.of<BuzzScoreXTrendingStock>(s.union([s.float64()]));

export const buzzScoreXTrendingStockSchema: Schema<BuzzScoreXTrendingStock> = s.lazySchema(() =>
  s.of<BuzzScoreXTrendingStock>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
