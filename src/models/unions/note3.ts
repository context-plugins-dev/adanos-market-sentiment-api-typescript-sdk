import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Additional status info (e.g., worker crash warning) */
export type Note3 = string;

export const note3Schema: Schema<Note3> = s.of<Note3>(s.union([s.string()]));
