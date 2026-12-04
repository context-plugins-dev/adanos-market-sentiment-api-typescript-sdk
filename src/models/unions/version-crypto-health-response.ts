import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type VersionCryptoHealthResponse = string;

export const versionCryptoHealthResponseSchema: Schema<VersionCryptoHealthResponse> =
  s.of<VersionCryptoHealthResponse>(s.union([s.string()]));
