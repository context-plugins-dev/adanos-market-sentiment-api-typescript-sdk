import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Market-level activity buzz score for this selected in-period snapshot */
export type BuzzScorePolymarketTopMention = number;

export const buzzScorePolymarketTopMentionInternalSchema: Schema<BuzzScorePolymarketTopMention> =
  s.of<BuzzScorePolymarketTopMention>(s.union([s.float64()]));

export const buzzScorePolymarketTopMentionSchema: Schema<BuzzScorePolymarketTopMention> = s.lazySchema(() =>
  s.of<BuzzScorePolymarketTopMention>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
