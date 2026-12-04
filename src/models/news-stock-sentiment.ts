import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bearishPctNewsCompareStockItemInternalSchema,
  bearishPctNewsCompareStockItemSchema,
  type BearishPctNewsCompareStockItem,
} from "./unions/bearish-pct-news-compare-stock-item.js";
import {
  bullishPctNewsCompareStockItemInternalSchema,
  bullishPctNewsCompareStockItemSchema,
  type BullishPctNewsCompareStockItem,
} from "./unions/bullish-pct-news-compare-stock-item.js";
import {
  buzzScoreNewsCompareStockItemInternalSchema,
  buzzScoreNewsCompareStockItemSchema,
  type BuzzScoreNewsCompareStockItem,
} from "./unions/buzz-score-news-compare-stock-item.js";
import {
  companyNameNewsStockSentimentSchema,
  type CompanyNameNewsStockSentiment,
} from "./unions/company-name-news-stock-sentiment.js";
import { dailyTrendInternalSchema, dailyTrendSchema, type DailyTrend } from "./unions/daily-trend.js";
import { mentionsSchema, type Mentions } from "./unions/mentions.js";
import { negativeCountSchema, type NegativeCount } from "./unions/negative-count.js";
import { neutralCountSchema, type NeutralCount } from "./unions/neutral-count.js";
import { periodDaysSchema, type PeriodDays } from "./unions/period-days.js";
import { positiveCountSchema, type PositiveCount } from "./unions/positive-count.js";
import {
  sentimentScoreNewsStockSentimentInternalSchema,
  sentimentScoreNewsStockSentimentSchema,
  type SentimentScoreNewsStockSentiment,
} from "./unions/sentiment-score-news-stock-sentiment.js";
import { sourceCountSchema, type SourceCount } from "./unions/source-count.js";
import { topMentionsInternalSchema, topMentionsSchema, type TopMentions } from "./unions/top-mentions.js";
import { topSourcesInternalSchema, topSourcesSchema, type TopSources } from "./unions/top-sources.js";
import {
  trendNewsSearchSummarySchema,
  type TrendNewsSearchSummary,
} from "./unions/trend-news-search-summary.js";

/** Detailed sentiment analysis for a specific stock ticker from news mentions. */
export type NewsStockSentiment = {
  /** Stock ticker symbol */
  ticker: string;
  /**
   * Company or fund name from resolved instrument metadata or the Legacy reference (null if
   * unavailable)
   */
  companyName?: CompanyNameNewsStockSentiment;
  /**
   * Legacy v1 data-availability flag. `true` means this service has qualifying data for this
   * asset/window. `false` means the asset is supported, but this service has no qualifying data for
   * the requested window. Planned for removal in v2.
   *
   * @deprecated
   */
  found: boolean;
  /** Buzz Score (0-100). Asymptotic scaling above 50. */
  buzzScore?: BuzzScoreNewsCompareStockItem;
  /** Total mentions in the selected period */
  mentions?: Mentions;
  /** Average sentiment score (-1 bearish to +1 bullish) */
  sentimentScore?: SentimentScoreNewsStockSentiment;
  /**
   * Deprecated. Prefer bullish_pct with mentions for public analysis; retained for v1
   * compatibility.
   *
   * @deprecated
   */
  positiveCount?: PositiveCount;
  /**
   * Deprecated. Prefer bearish_pct with mentions for public analysis; retained for v1
   * compatibility.
   *
   * @deprecated
   */
  negativeCount?: NegativeCount;
  /**
   * Deprecated. Prefer bullish_pct, bearish_pct and mentions for public analysis; retained for v1
   * compatibility.
   *
   * @deprecated
   */
  neutralCount?: NeutralCount;
  /** Number of sources with mentions */
  sourceCount?: SourceCount;
  /**
   * Activity momentum over the current 3 UTC days vs previous 3 UTC days using mentions/articles
   * and source breadth; not price movement. For `from`/`to`, anchors at `to` (or now when `to` is
   * today).
   */
  trend?: TrendNewsSearchSummary;
  /** Percentage of bullish mentions */
  bullishPct?: BullishPctNewsCompareStockItem;
  /** Percentage of bearish mentions */
  bearishPct?: BearishPctNewsCompareStockItem;
  /** Analysis period in days */
  periodDays?: PeriodDays;
  /** Top sources by mention count */
  topSources?: TopSources;
  /** Daily mention breakdown for the selected period, with sentiment and buzz_score */
  dailyTrend?: DailyTrend;
  /** Top news mentions from the selected period, ranked by recency */
  topMentions?: TopMentions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const newsStockSentimentProperties: s.Shape<NewsStockSentiment> = {
  ticker: s.string(),
  companyName: s.optional(s.lazy(() => companyNameNewsStockSentimentSchema)),
  found: s.boolean(),
  buzzScore: s.optional(s.lazy(() => buzzScoreNewsCompareStockItemInternalSchema)),
  mentions: s.optional(s.lazy(() => mentionsSchema)),
  sentimentScore: s.optional(s.lazy(() => sentimentScoreNewsStockSentimentInternalSchema)),
  positiveCount: s.optional(s.lazy(() => positiveCountSchema)),
  negativeCount: s.optional(s.lazy(() => negativeCountSchema)),
  neutralCount: s.optional(s.lazy(() => neutralCountSchema)),
  sourceCount: s.optional(s.lazy(() => sourceCountSchema)),
  trend: s.optional(s.lazy(() => trendNewsSearchSummarySchema)),
  bullishPct: s.optional(s.lazy(() => bullishPctNewsCompareStockItemInternalSchema)),
  bearishPct: s.optional(s.lazy(() => bearishPctNewsCompareStockItemInternalSchema)),
  periodDays: s.optional(s.lazy(() => periodDaysSchema)),
  topSources: s.optional(s.lazy(() => topSourcesInternalSchema)),
  dailyTrend: s.optional(s.lazy(() => dailyTrendInternalSchema)),
  topMentions: s.optional(s.lazy(() => topMentionsInternalSchema)),
  _keysMap: {
    companyName: "company_name",
    buzzScore: "buzz_score",
    sentimentScore: "sentiment_score",
    positiveCount: "positive_count",
    negativeCount: "negative_count",
    neutralCount: "neutral_count",
    sourceCount: "source_count",
    bullishPct: "bullish_pct",
    bearishPct: "bearish_pct",
    periodDays: "period_days",
    topSources: "top_sources",
    dailyTrend: "daily_trend",
    topMentions: "top_mentions",
  },
};

export const newsStockSentimentInternalSchema: Schema<NewsStockSentiment> = s.object<NewsStockSentiment>(
  newsStockSentimentProperties,
  { additionalProperties: s.json() },
);

export const newsStockSentimentSchema: Schema<NewsStockSentiment> = s.lazySchema(() =>
  s.object<NewsStockSentiment>(
    {
      ...newsStockSentimentProperties,
      buzzScore: s.optional(s.lazy(() => buzzScoreNewsCompareStockItemSchema)),
      sentimentScore: s.optional(s.lazy(() => sentimentScoreNewsStockSentimentSchema)),
      bullishPct: s.optional(s.lazy(() => bullishPctNewsCompareStockItemSchema)),
      bearishPct: s.optional(s.lazy(() => bearishPctNewsCompareStockItemSchema)),
      topSources: s.optional(s.lazy(() => topSourcesSchema)),
      dailyTrend: s.optional(s.lazy(() => dailyTrendSchema)),
      topMentions: s.optional(s.lazy(() => topMentionsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
