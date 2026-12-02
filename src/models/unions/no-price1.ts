import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** NO price from the selected in-period snapshot; not necessarily live */
export type NoPrice1 = number;

export const noPrice1InternalSchema: Schema<NoPrice1> = s.of<NoPrice1>(s.union([s.float64()]));

export const noPrice1Schema: Schema<NoPrice1> = s.lazySchema(() =>
  s.of<NoPrice1>(s.union([s.float64().check(s.gte(0), s.lte(1))])),
);
