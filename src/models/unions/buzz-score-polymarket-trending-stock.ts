import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Polymarket activity/flow discovery score (0-100); not directional sentiment */
export type BuzzScorePolymarketTrendingStock = number;

export const buzzScorePolymarketTrendingStockInternalSchema: Schema<BuzzScorePolymarketTrendingStock> =
  s.of<BuzzScorePolymarketTrendingStock>(s.union([s.float64()]));

export const buzzScorePolymarketTrendingStockSchema: Schema<BuzzScorePolymarketTrendingStock> = s.lazySchema(
  () => s.of<BuzzScorePolymarketTrendingStock>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
