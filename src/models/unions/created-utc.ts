import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** ISO timestamp of creation when available */
export type CreatedUtc = Date;

export const createdUtcSchema: Schema<CreatedUtc> = s.of<CreatedUtc>(s.union([s.dateTime()]));
