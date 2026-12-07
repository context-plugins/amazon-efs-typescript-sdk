import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceIdTypeAccountPreferences201521RequestSchema,
  type ResourceIdTypeAccountPreferences201521Request,
} from "./resource-id-type-account-preferences201521-request.js";

export type AccountPreferences201521Request = {
  /**
   * Specifies the EFS resource ID preference to set for the user's Amazon Web Services account, in
   * the current Amazon Web Services Region, either LONG_ID (17 characters), or SHORT_ID (8
   * characters). Starting in October, 2021, you will receive an error when setting the account
   * preference to SHORT_ID. Contact Amazon Web Services support if you receive an error and must
   * use short IDs for file system and mount target resources.
   */
  resourceIdType: ResourceIdTypeAccountPreferences201521Request;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountPreferences201521RequestSchema: Schema<AccountPreferences201521Request> =
  s.object<AccountPreferences201521Request>(
    {
      resourceIdType: resourceIdTypeAccountPreferences201521RequestSchema,
      _keysMap: {
        resourceIdType: "ResourceIdType",
      },
    },
    { additionalProperties: s.json() },
  );
