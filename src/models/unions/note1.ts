import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Additional status information, for example why collection is not running */
export type Note1 = string;

export const note1Schema: Schema<Note1> = s.of<Note1>(s.union([s.string()]));
