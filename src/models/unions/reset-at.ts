import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** ISO 8601 timestamp when the current window resets */
export type ResetAt = Date;

export const resetAtSchema: Schema<ResetAt> = s.of<ResetAt>(s.union([s.dateTime()]));
