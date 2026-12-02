import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { trendSchema, type Trend } from "../trend.js";

/**
 * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions/articles and
 * source breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is today).
 */
export type Trend2AdanosFinanceSentimentApi = Trend;

export const trend2AdanosFinanceSentimentApiSchema: Schema<Trend2AdanosFinanceSentimentApi> =
  s.of<Trend2AdanosFinanceSentimentApi>(s.union([s.lazy(() => trendSchema)]));
