import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Quantity checked against the account tier limit */
export type EnforcedQuantity = string;

export const enforcedQuantitySchema: Schema<EnforcedQuantity> = s.of<EnforcedQuantity>(s.union([s.string()]));
