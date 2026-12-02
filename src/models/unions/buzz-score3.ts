import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Asset buzz score in the selected period */
export type BuzzScore3 = number;

export const buzzScore3InternalSchema: Schema<BuzzScore3> = s.of<BuzzScore3>(s.union([s.float64()]));

export const buzzScore3Schema: Schema<BuzzScore3> = s.lazySchema(() =>
  s.of<BuzzScore3>(s.union([s.float64().check(s.gte(0), s.lte(100))])),
);
