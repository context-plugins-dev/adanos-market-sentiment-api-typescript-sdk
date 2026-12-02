import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  unsupportedAssetErrorDetail2Schema,
  type UnsupportedAssetErrorDetail2,
} from "./unsupported-asset-error-detail2.js";

/** Error response for unsupported v1 stock/crypto asset requests. */
export type UnsupportedAssetErrorError = {
  /** Structured unsupported asset details */
  detail: UnsupportedAssetErrorDetail2;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unsupportedAssetErrorErrorSchema: Schema<UnsupportedAssetErrorError> =
  s.object<UnsupportedAssetErrorError>(
    {
      detail: unsupportedAssetErrorDetail2Schema,
    },
    { additionalProperties: s.json() },
  );
