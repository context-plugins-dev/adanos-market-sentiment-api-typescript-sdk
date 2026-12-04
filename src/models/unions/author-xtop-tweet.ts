import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Author username */
export type AuthorXTopTweet = string;

export const authorXTopTweetSchema: Schema<AuthorXTopTweet> = s.of<AuthorXTopTweet>(s.union([s.string()]));
