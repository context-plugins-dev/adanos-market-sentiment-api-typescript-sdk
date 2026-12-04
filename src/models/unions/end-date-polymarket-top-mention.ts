import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Market end date (ISO) */
export type EndDatePolymarketTopMention = string;

export const endDatePolymarketTopMentionSchema: Schema<EndDatePolymarketTopMention> =
  s.of<EndDatePolymarketTopMention>(s.union([s.string()]));
