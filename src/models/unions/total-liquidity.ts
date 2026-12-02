import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Windowed aggregated liquidity signal in USD over the selected period; not a current snapshot */
export type TotalLiquidity = number;

export const totalLiquidityInternalSchema: Schema<TotalLiquidity> = s.of<TotalLiquidity>(
  s.union([s.float64()]),
);

export const totalLiquiditySchema: Schema<TotalLiquidity> = s.lazySchema(() =>
  s.of<TotalLiquidity>(s.union([s.float64().check(s.gte(0))])),
);
