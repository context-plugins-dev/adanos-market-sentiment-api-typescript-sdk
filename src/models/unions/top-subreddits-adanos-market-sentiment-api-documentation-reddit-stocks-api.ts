import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  subredditCountModelInternalSchema,
  subredditCountModelSchema,
  type SubredditCountModel,
} from "../subreddit-count-model.js";

/** Top subreddits by attributed mention count */
export type TopSubredditsAdanosMarketSentimentApiDocumentationRedditStocksApi = SubredditCountModel[];

export const topSubredditsAdanosMarketSentimentApiDocumentationRedditStocksApiInternalSchema: Schema<TopSubredditsAdanosMarketSentimentApiDocumentationRedditStocksApi> =
  s.of<TopSubredditsAdanosMarketSentimentApiDocumentationRedditStocksApi>(
    s.union([s.array(s.lazy(() => subredditCountModelInternalSchema))]),
  );

export const topSubredditsAdanosMarketSentimentApiDocumentationRedditStocksApiSchema: Schema<TopSubredditsAdanosMarketSentimentApiDocumentationRedditStocksApi> =
  s.lazySchema(() =>
    s.of<TopSubredditsAdanosMarketSentimentApiDocumentationRedditStocksApi>(
      s.union([s.array(s.lazy(() => subredditCountModelSchema))]),
    ),
  );
