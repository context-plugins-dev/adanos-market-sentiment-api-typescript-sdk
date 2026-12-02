import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Average YES-token spread across current open snapshot markets with bid/ask spread evidence */
export type AvgSpread = number;

export const avgSpreadInternalSchema: Schema<AvgSpread> = s.of<AvgSpread>(s.union([s.float64()]));

export const avgSpreadSchema: Schema<AvgSpread> = s.lazySchema(() =>
  s.of<AvgSpread>(s.union([s.float64().check(s.gte(0))])),
);
