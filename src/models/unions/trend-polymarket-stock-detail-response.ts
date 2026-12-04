import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { trendSchema, type Trend } from "../trend.js";

/**
 * Flow momentum over the current 3 UTC days vs previous 3 UTC days using trades, volume, market
 * breadth and liquidity; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is
 * today).
 */
export type TrendPolymarketStockDetailResponse = Trend;

export const trendPolymarketStockDetailResponseSchema: Schema<TrendPolymarketStockDetailResponse> =
  s.of<TrendPolymarketStockDetailResponse>(s.union([s.lazy(() => trendSchema)]));
