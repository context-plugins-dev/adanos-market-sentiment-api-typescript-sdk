import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Earliest public data date for the platform */
export type AvailableSince = string;

export const availableSinceSchema: Schema<AvailableSince> = s.of<AvailableSince>(s.union([s.dateOnly()]));
