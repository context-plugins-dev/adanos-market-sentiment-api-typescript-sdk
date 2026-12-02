import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** YES price from this snapshot */
export type YesPrice = number;

export const yesPriceInternalSchema: Schema<YesPrice> = s.of<YesPrice>(s.union([s.float64()]));

export const yesPriceSchema: Schema<YesPrice> = s.lazySchema(() =>
  s.of<YesPrice>(s.union([s.float64().check(s.gte(0), s.lte(1))])),
);
