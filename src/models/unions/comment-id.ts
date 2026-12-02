import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Reddit comment identifier when the mention comes from a comment */
export type CommentId = string;

export const commentIdSchema: Schema<CommentId> = s.of<CommentId>(s.union([s.string()]));
