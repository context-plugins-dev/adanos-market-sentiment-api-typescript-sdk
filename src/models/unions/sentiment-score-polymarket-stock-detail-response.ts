import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Orderbook-aware implied sentiment; null when no directional sentiment evidence exists in the
 * selected period
 */
export type SentimentScorePolymarketStockDetailResponse = number;

export const sentimentScorePolymarketStockDetailResponseInternalSchema: Schema<SentimentScorePolymarketStockDetailResponse> =
  s.of<SentimentScorePolymarketStockDetailResponse>(s.union([s.float64()]));

export const sentimentScorePolymarketStockDetailResponseSchema: Schema<SentimentScorePolymarketStockDetailResponse> =
  s.lazySchema(() =>
    s.of<SentimentScorePolymarketStockDetailResponse>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
  );
