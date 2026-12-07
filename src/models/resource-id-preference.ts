import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceIdTypeSchema, type ResourceIdType } from "./resource-id-type.js";
import { resourceSchema, type Resource } from "./resource.js";

export type ResourceIdPreference = {
  /**
   * Identifies the EFS resource ID preference, either LONG_ID (17 characters) or SHORT_ID (8
   * characters).
   */
  resourceIdType?: ResourceIdType;
  /**
   * Identifies the Amazon EFS resources to which the ID preference setting applies, FILE_SYSTEM and
   * MOUNT_TARGET.
   */
  resources?: Resource[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceIdPreferenceSchema: Schema<ResourceIdPreference> = s.object<ResourceIdPreference>(
  {
    resourceIdType: s.optional(s.lazy(() => resourceIdTypeSchema)),
    resources: s.optional(s.array(s.lazy(() => resourceSchema))),
    _keysMap: {
      resourceIdType: "ResourceIdType",
      resources: "Resources",
    },
  },
  { additionalProperties: s.json() },
);
