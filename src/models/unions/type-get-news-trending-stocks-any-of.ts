import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { typeSchema, type Type } from "../type.js";

/** Filter by asset type. Omit or use 'all' for all assets. */
export type TypeGetNewsTrendingStocksAnyOf = Type;

export const typeGetNewsTrendingStocksAnyOfSchema: Schema<TypeGetNewsTrendingStocksAnyOf> =
  s.of<TypeGetNewsTrendingStocksAnyOf>(s.union([s.lazy(() => typeSchema)]));
