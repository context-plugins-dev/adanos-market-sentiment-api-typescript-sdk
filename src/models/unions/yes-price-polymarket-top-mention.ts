import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** YES price from the selected in-period snapshot; not necessarily live */
export type YesPricePolymarketTopMention = number;

export const yesPricePolymarketTopMentionInternalSchema: Schema<YesPricePolymarketTopMention> =
  s.of<YesPricePolymarketTopMention>(s.union([s.float64()]));

export const yesPricePolymarketTopMentionSchema: Schema<YesPricePolymarketTopMention> = s.lazySchema(() =>
  s.of<YesPricePolymarketTopMention>(s.union([s.float64().check(s.gte(0), s.lte(1))])),
);
