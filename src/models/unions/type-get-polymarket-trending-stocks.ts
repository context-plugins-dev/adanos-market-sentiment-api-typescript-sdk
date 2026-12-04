import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { typeSchema, type Type } from "../type.js";

/** Filter by asset type. Omit or use 'all' for all assets. */
export type TypeGetPolymarketTrendingStocks = Type;

export const typeGetPolymarketTrendingStocksSchema: Schema<TypeGetPolymarketTrendingStocks> =
  s.of<TypeGetPolymarketTrendingStocks>(s.union([s.lazy(() => typeSchema)]));
