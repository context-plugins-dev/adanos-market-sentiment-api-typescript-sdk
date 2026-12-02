import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** YES price from the selected in-period snapshot; not necessarily live */
export type YesPrice1 = number;

export const yesPrice1InternalSchema: Schema<YesPrice1> = s.of<YesPrice1>(s.union([s.float64()]));

export const yesPrice1Schema: Schema<YesPrice1> = s.lazySchema(() =>
  s.of<YesPrice1>(s.union([s.float64().check(s.gte(0), s.lte(1))])),
);
