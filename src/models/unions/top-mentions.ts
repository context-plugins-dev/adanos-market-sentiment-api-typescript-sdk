import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  newsTopMentionInternalSchema,
  newsTopMentionSchema,
  type NewsTopMention,
} from "../news-top-mention.js";

/** Top news mentions from the selected period, ranked by recency */
export type TopMentions = NewsTopMention[];

export const topMentionsInternalSchema: Schema<TopMentions> = s.of<TopMentions>(
  s.union([s.array(s.lazy(() => newsTopMentionInternalSchema))]),
);

export const topMentionsSchema: Schema<TopMentions> = s.lazySchema(() =>
  s.of<TopMentions>(s.union([s.array(s.lazy(() => newsTopMentionSchema))])),
);
