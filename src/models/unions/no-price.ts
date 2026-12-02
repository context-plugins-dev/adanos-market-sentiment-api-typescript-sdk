import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** NO price from this snapshot */
export type NoPrice = number;

export const noPriceInternalSchema: Schema<NoPrice> = s.of<NoPrice>(s.union([s.float64()]));

export const noPriceSchema: Schema<NoPrice> = s.lazySchema(() =>
  s.of<NoPrice>(s.union([s.float64().check(s.gte(0), s.lte(1))])),
);
