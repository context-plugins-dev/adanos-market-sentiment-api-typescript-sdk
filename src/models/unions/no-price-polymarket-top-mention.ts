import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** NO price from the selected in-period snapshot; not necessarily live */
export type NoPricePolymarketTopMention = number;

export const noPricePolymarketTopMentionInternalSchema: Schema<NoPricePolymarketTopMention> =
  s.of<NoPricePolymarketTopMention>(s.union([s.float64()]));

export const noPricePolymarketTopMentionSchema: Schema<NoPricePolymarketTopMention> = s.lazySchema(() =>
  s.of<NoPricePolymarketTopMention>(s.union([s.float64().check(s.gte(0), s.lte(1))])),
);
