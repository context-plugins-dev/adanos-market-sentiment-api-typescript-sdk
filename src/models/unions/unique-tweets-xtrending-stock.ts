import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Number of unique tweets mentioning this ticker (distinct tweet_id) */
export type UniqueTweetsXTrendingStock = number;

export const uniqueTweetsXTrendingStockSchema: Schema<UniqueTweetsXTrendingStock> =
  s.of<UniqueTweetsXTrendingStock>(s.union([s.int()]));
