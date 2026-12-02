import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type MarketCapUsd = number;

export const marketCapUsdSchema: Schema<MarketCapUsd> = s.of<MarketCapUsd>(s.union([s.float64()]));
