import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** VADER compound score after finance lexicon tuning */
export type VaderCompound = number;

export const vaderCompoundInternalSchema: Schema<VaderCompound> = s.of<VaderCompound>(s.union([s.float64()]));

export const vaderCompoundSchema: Schema<VaderCompound> = s.lazySchema(() =>
  s.of<VaderCompound>(s.union([s.float64().check(s.gte(-1), s.lte(1))])),
);
