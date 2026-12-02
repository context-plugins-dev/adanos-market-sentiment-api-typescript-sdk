import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  polymarketTickerPulseInternalSchema,
  polymarketTickerPulseSchema,
  type PolymarketTickerPulse,
} from "../polymarket-ticker-pulse.js";

/**
 * Compact current Polymarket interpretation built from locally stored latest snapshot evidence.
 * Does not duplicate top-level aggregate fields; concrete market evidence remains in
 * `top_mentions`.
 */
export type Pulse = PolymarketTickerPulse;

export const pulseInternalSchema: Schema<Pulse> = s.of<Pulse>(
  s.union([s.lazy(() => polymarketTickerPulseInternalSchema)]),
);

export const pulseSchema: Schema<Pulse> = s.lazySchema(() =>
  s.of<Pulse>(s.union([s.lazy(() => polymarketTickerPulseSchema)])),
);
