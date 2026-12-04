import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Error message if unhealthy */
export type ErrorHealthResponse = string;

export const errorHealthResponseSchema: Schema<ErrorHealthResponse> = s.of<ErrorHealthResponse>(
  s.union([s.string()]),
);
