import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type MarketCapRank = number;

export const marketCapRankSchema: Schema<MarketCapRank> = s.of<MarketCapRank>(s.union([s.int()]));
