import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Total likes across all tweet mentions */
export type TotalUpvotesXStockDetailResponse = number;

export const totalUpvotesXStockDetailResponseSchema: Schema<TotalUpvotesXStockDetailResponse> =
  s.of<TotalUpvotesXStockDetailResponse>(s.union([s.int()]));
