import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  dailyTrendItemInternalSchema,
  dailyTrendItemSchema,
  type DailyTrendItem,
} from "../daily-trend-item.js";

/** Daily mention breakdown for the selected period, with sentiment and buzz_score */
export type DailyTrend = DailyTrendItem[];

export const dailyTrendInternalSchema: Schema<DailyTrend> = s.of<DailyTrend>(
  s.union([s.array(s.lazy(() => dailyTrendItemInternalSchema))]),
);

export const dailyTrendSchema: Schema<DailyTrend> = s.lazySchema(() =>
  s.of<DailyTrend>(s.union([s.array(s.lazy(() => dailyTrendItemSchema))])),
);
