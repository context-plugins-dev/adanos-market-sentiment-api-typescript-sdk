import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type ErrorCryptoHealthResponse = string;

export const errorCryptoHealthResponseSchema: Schema<ErrorCryptoHealthResponse> =
  s.of<ErrorCryptoHealthResponse>(s.union([s.string()]));
