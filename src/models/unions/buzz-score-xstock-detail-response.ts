import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Buzz score (0-100) from tweet activity, including author diversity (null if not found) */
export type BuzzScoreXStockDetailResponse = number;

export const buzzScoreXStockDetailResponseInternalSchema: Schema<BuzzScoreXStockDetailResponse> =
  s.of<BuzzScoreXStockDetailResponse>(s.union([s.float64()]));

export const buzzScoreXStockDetailResponseSchema: Schema<BuzzScoreXStockDetailResponse> = s.lazySchema(() =>
  s.of<BuzzScoreXStockDetailResponse>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
