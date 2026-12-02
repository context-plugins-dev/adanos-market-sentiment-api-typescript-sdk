import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Additional status information */
export type Note2 = string;

export const note2Schema: Schema<Note2> = s.of<Note2>(s.union([s.string()]));
