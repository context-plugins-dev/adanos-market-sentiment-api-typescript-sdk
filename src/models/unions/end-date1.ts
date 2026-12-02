import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Market end date (ISO) */
export type EndDate1 = string;

export const endDate1Schema: Schema<EndDate1> = s.of<EndDate1>(s.union([s.string()]));
