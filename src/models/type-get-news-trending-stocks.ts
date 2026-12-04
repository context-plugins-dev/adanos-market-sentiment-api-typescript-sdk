import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filter by asset type. Omit or use 'all' for all assets. */
export const TypeGetNewsTrendingStocks = {
  Stock: "stock",
  Etf: "etf",
  All: "all",
} as const;
export type TypeGetNewsTrendingStocks =
  | (typeof TypeGetNewsTrendingStocks)[keyof typeof TypeGetNewsTrendingStocks]
  | (string & {});

export const typeGetNewsTrendingStocksSchema: EnumSchema<TypeGetNewsTrendingStocks> =
  s.enumOf<TypeGetNewsTrendingStocks>(TypeGetNewsTrendingStocks);
