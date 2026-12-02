import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Invalid query parameter name */
export type Field = string;

export const fieldSchema: Schema<Field> = s.of<Field>(s.union([s.string()]));
