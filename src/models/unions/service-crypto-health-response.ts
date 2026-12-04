import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type ServiceCryptoHealthResponse = string;

export const serviceCryptoHealthResponseSchema: Schema<ServiceCryptoHealthResponse> =
  s.of<ServiceCryptoHealthResponse>(s.union([s.string()]));
