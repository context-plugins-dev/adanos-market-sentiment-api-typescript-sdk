import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Exact service-wide observed participant/proxy-wallet union in the selected period; null when
 * retained wallet-level trades do not fully cover the requested window
 */
export type UniqueTradersPolymarketMarketSentimentResponse = number;

export const uniqueTradersPolymarketMarketSentimentResponseInternalSchema: Schema<UniqueTradersPolymarketMarketSentimentResponse> =
  s.of<UniqueTradersPolymarketMarketSentimentResponse>(s.union([s.int()]));

export const uniqueTradersPolymarketMarketSentimentResponseSchema: Schema<UniqueTradersPolymarketMarketSentimentResponse> =
  s.lazySchema(() =>
    s.of<UniqueTradersPolymarketMarketSentimentResponse>(s.union([s.int().check(s.gte(0))])),
  );
