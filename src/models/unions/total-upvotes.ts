import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Net upvotes (Reddit score) across attributed mentions; negative when downvotes prevail */
export type TotalUpvotes = number;

export const totalUpvotesSchema: Schema<TotalUpvotes> = s.of<TotalUpvotes>(s.union([s.int()]));
