import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Number of days requested */
export type RequestedDays = number;

export const requestedDaysSchema: Schema<RequestedDays> = s.of<RequestedDays>(s.union([s.int()]));
