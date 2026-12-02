import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Total likes across all tweet mentions */
export type TotalUpvotes1 = number;

export const totalUpvotes1Schema: Schema<TotalUpvotes1> = s.of<TotalUpvotes1>(s.union([s.int()]));
