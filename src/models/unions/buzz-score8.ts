import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Service-wide Polymarket heat score relative to the service's trailing 90-day baseline. Around 50
 * = normal activity, higher values = hotter-than-usual Polymarket activity.
 */
export type BuzzScore8 = number;

export const buzzScore8InternalSchema: Schema<BuzzScore8> = s.of<BuzzScore8>(s.union([s.float64()]));

export const buzzScore8Schema: Schema<BuzzScore8> = s.lazySchema(() =>
  s.of<BuzzScore8>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
