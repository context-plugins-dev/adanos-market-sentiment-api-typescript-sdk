import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Parent tweet identifier for replies */
export type ParentTweetId = string;

export const parentTweetIdSchema: Schema<ParentTweetId> = s.of<ParentTweetId>(s.union([s.string()]));
