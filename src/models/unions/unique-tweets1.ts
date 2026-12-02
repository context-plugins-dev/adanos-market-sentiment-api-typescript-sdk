import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Number of unique tweets mentioning this ticker (distinct tweet_id) */
export type UniqueTweets1 = number;

export const uniqueTweets1Schema: Schema<UniqueTweets1> = s.of<UniqueTweets1>(s.union([s.int()]));
