import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { topMentionInternalSchema, topMentionSchema, type TopMention } from "../top-mention.js";

/** Top explicit mentions from the selected period, ranked by upvotes */
export type TopMentionsAdanosMarketSentimentApiDocumentationRedditStocksApi = TopMention[];

export const topMentionsAdanosMarketSentimentApiDocumentationRedditStocksApiInternalSchema: Schema<TopMentionsAdanosMarketSentimentApiDocumentationRedditStocksApi> =
  s.of<TopMentionsAdanosMarketSentimentApiDocumentationRedditStocksApi>(
    s.union([s.array(s.lazy(() => topMentionInternalSchema))]),
  );

export const topMentionsAdanosMarketSentimentApiDocumentationRedditStocksApiSchema: Schema<TopMentionsAdanosMarketSentimentApiDocumentationRedditStocksApi> =
  s.lazySchema(() =>
    s.of<TopMentionsAdanosMarketSentimentApiDocumentationRedditStocksApi>(
      s.union([s.array(s.lazy(() => topMentionSchema))]),
    ),
  );
