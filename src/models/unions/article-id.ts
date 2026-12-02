import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Article identifier when available */
export type ArticleId = string;

export const articleIdSchema: Schema<ArticleId> = s.of<ArticleId>(s.union([s.string()]));
