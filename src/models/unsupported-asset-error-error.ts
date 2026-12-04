import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  unsupportedAssetErrorDetailVariantSpphqvSchema,
  type UnsupportedAssetErrorDetailVariantSpphqv,
} from "./unsupported-asset-error-detail-variant-spphqv.js";

/** Error response for unsupported v1 stock/crypto asset requests. */
export type UnsupportedAssetErrorError = {
  /** Structured unsupported asset details */
  detail: UnsupportedAssetErrorDetailVariantSpphqv;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unsupportedAssetErrorErrorSchema: Schema<UnsupportedAssetErrorError> =
  s.object<UnsupportedAssetErrorError>(
    {
      detail: unsupportedAssetErrorDetailVariantSpphqvSchema,
    },
    { additionalProperties: s.json() },
  );
