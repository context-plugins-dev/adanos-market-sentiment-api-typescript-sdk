import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { avgSpreadInternalSchema, avgSpreadSchema, type AvgSpread } from "./unions/avg-spread.js";
import {
  directionalCoverageInternalSchema,
  directionalCoverageSchema,
  type DirectionalCoverage,
} from "./unions/directional-coverage.js";
import { snapshotAtSchema, type SnapshotAt } from "./unions/snapshot-at.js";
import {
  tradedMarketPctInternalSchema,
  tradedMarketPctSchema,
  type TradedMarketPct,
} from "./unions/traded-market-pct.js";
import {
  zeroTradeMarketPctInternalSchema,
  zeroTradeMarketPctSchema,
  type ZeroTradeMarketPct,
} from "./unions/zero-trade-market-pct.js";

/** Compact non-duplicative quality summary for the pulse inputs */
export type PolymarketPulseEvidencePolymarketTickerPulse = {
  /** Share of current open snapshot markets with outcome-aware directional evidence */
  directionalCoverage?: DirectionalCoverage;
  /** Share of current open snapshot markets with trades in the latest UTC day */
  tradedMarketPct?: TradedMarketPct;
  /** Share of current open snapshot markets without trades in the latest UTC day */
  zeroTradeMarketPct?: ZeroTradeMarketPct;
  /** Average YES-token spread across current open snapshot markets with bid/ask spread evidence */
  avgSpread?: AvgSpread;
  /** Latest stored snapshot timestamp used by the pulse read model */
  snapshotAt?: SnapshotAt;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const polymarketPulseEvidencePolymarketTickerPulseProperties: s.Shape<PolymarketPulseEvidencePolymarketTickerPulse> =
  {
    directionalCoverage: s.optional(s.lazy(() => directionalCoverageInternalSchema)),
    tradedMarketPct: s.optional(s.lazy(() => tradedMarketPctInternalSchema)),
    zeroTradeMarketPct: s.optional(s.lazy(() => zeroTradeMarketPctInternalSchema)),
    avgSpread: s.optional(s.lazy(() => avgSpreadInternalSchema)),
    snapshotAt: s.optional(s.lazy(() => snapshotAtSchema)),
    _keysMap: {
      directionalCoverage: "directional_coverage",
      tradedMarketPct: "traded_market_pct",
      zeroTradeMarketPct: "zero_trade_market_pct",
      avgSpread: "avg_spread",
      snapshotAt: "snapshot_at",
    },
  };

export const polymarketPulseEvidencePolymarketTickerPulseInternalSchema: Schema<PolymarketPulseEvidencePolymarketTickerPulse> =
  s.object<PolymarketPulseEvidencePolymarketTickerPulse>(
    polymarketPulseEvidencePolymarketTickerPulseProperties,
    { additionalProperties: s.json() },
  );

export const polymarketPulseEvidencePolymarketTickerPulseSchema: Schema<PolymarketPulseEvidencePolymarketTickerPulse> =
  s.lazySchema(() =>
    s.object<PolymarketPulseEvidencePolymarketTickerPulse>(
      {
        ...polymarketPulseEvidencePolymarketTickerPulseProperties,
        directionalCoverage: s.optional(s.lazy(() => directionalCoverageSchema)),
        tradedMarketPct: s.optional(s.lazy(() => tradedMarketPctSchema)),
        zeroTradeMarketPct: s.optional(s.lazy(() => zeroTradeMarketPctSchema)),
        avgSpread: s.optional(s.lazy(() => avgSpreadSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );
