import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Public article author/byline when available */
export type Author = string;

export const authorSchema: Schema<Author> = s.of<Author>(s.union([s.string()]));
