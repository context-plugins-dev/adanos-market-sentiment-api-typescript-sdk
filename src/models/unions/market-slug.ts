import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Polymarket market slug */
export type MarketSlug = string;

export const marketSlugSchema: Schema<MarketSlug> = s.of<MarketSlug>(s.union([s.string()]));
