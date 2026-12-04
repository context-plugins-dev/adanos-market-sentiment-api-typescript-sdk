import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { moodSchema, type Mood } from "./mood.js";
import {
  polymarketPulseEvidencePolymarketTickerPulseInternalSchema,
  polymarketPulseEvidencePolymarketTickerPulseSchema,
  type PolymarketPulseEvidencePolymarketTickerPulse,
} from "./polymarket-pulse-evidence-polymarket-ticker-pulse.js";

/** Compact interpretation layer for current ticker-level Polymarket data. */
export type PolymarketTickerPulse = {
  /** Current compact Polymarket interpretation for this ticker */
  mood: Mood;
  /** Interpretation confidence capped by coverage, trade breadth, spread, liquidity and recency */
  confidence: number;
  /** True when current evidence is insufficient for a strong directional interpretation */
  thinData: boolean;
  /** Stable machine-readable reason codes explaining the pulse interpretation */
  why: string[];
  /** Stable machine-readable data quality, freshness and tradability warnings */
  warnings?: string[];
  /** Compact non-duplicative quality summary for the pulse inputs */
  evidence: PolymarketPulseEvidencePolymarketTickerPulse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const polymarketTickerPulseProperties: s.Shape<PolymarketTickerPulse> = {
  mood: moodSchema,
  confidence: s.float64(),
  thinData: s.boolean(),
  why: s.array(s.string()),
  warnings: s.optional(s.array(s.string())),
  evidence: polymarketPulseEvidencePolymarketTickerPulseInternalSchema,
  _keysMap: {
    thinData: "thin_data",
  },
};

export const polymarketTickerPulseInternalSchema: Schema<PolymarketTickerPulse> =
  s.object<PolymarketTickerPulse>(polymarketTickerPulseProperties, { additionalProperties: s.json() });

export const polymarketTickerPulseSchema: Schema<PolymarketTickerPulse> = s.lazySchema(() =>
  s.object<PolymarketTickerPulse>(
    {
      ...polymarketTickerPulseProperties,
      confidence: s.float64().check(s.gte(0), s.lte(100)),
      why: s.array(s.string()).check(s.minLength(1), s.maxLength(4)),
      evidence: polymarketPulseEvidencePolymarketTickerPulseSchema,
    },
    { additionalProperties: s.json() },
  ),
);
