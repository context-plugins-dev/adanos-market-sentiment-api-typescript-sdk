import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Buzz Score (0-100). Asymptotic scaling above 50. */
export type BuzzScore4 = number;

export const buzzScore4InternalSchema: Schema<BuzzScore4> = s.of<BuzzScore4>(s.union([s.float64()]));

export const buzzScore4Schema: Schema<BuzzScore4> = s.lazySchema(() =>
  s.of<BuzzScore4>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
