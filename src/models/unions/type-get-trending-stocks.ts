import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { typeSchema, type Type } from "../type.js";

/** Filter by asset type. Omit or use 'all' for all assets. */
export type TypeGetTrendingStocks = Type;

export const typeGetTrendingStocksSchema: Schema<TypeGetTrendingStocks> = s.of<TypeGetTrendingStocks>(
  s.union([s.lazy(() => typeSchema)]),
);
