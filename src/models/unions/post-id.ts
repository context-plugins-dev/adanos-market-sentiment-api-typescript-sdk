import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Reddit post identifier */
export type PostId = string;

export const postIdSchema: Schema<PostId> = s.of<PostId>(s.union([s.string()]));
