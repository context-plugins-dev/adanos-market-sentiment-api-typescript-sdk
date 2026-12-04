import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { trendSchema, type Trend } from "../trend.js";

/**
 * Flow momentum over the current 3 UTC days vs previous 3 UTC days using trades, volume, market
 * breadth and liquidity; not price movement. Null when the selected window has no measurable
 * Polymarket heat. For `from`/`to`, anchors at `to` (or now when `to` is today).
 */
export type TrendPolymarketMarketSentimentResponse = Trend;

export const trendPolymarketMarketSentimentResponseSchema: Schema<TrendPolymarketMarketSentimentResponse> =
  s.of<TrendPolymarketMarketSentimentResponse>(s.union([s.lazy(() => trendSchema)]));
