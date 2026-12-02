import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Service-wide News heat score relative to the service's trailing 90-day baseline. Around 50 =
 * normal coverage heat, higher values = hotter-than-usual coverage.
 */
export type BuzzScore6 = number;

export const buzzScore6InternalSchema: Schema<BuzzScore6> = s.of<BuzzScore6>(s.union([s.float64()]));

export const buzzScore6Schema: Schema<BuzzScore6> = s.lazySchema(() =>
  s.of<BuzzScore6>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
