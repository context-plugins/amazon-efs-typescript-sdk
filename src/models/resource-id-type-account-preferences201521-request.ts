import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the EFS resource ID preference to set for the user's Amazon Web Services account, in
 * the current Amazon Web Services Region, either LONG_ID (17 characters), or SHORT_ID (8
 * characters). Starting in October, 2021, you will receive an error when setting the account
 * preference to SHORT_ID. Contact Amazon Web Services support if you receive an error and must use
 * short IDs for file system and mount target resources.
 */
export const ResourceIdTypeAccountPreferences201521Request = {
  LongId: "LONG_ID",
  ShortId: "SHORT_ID",
} as const;
export type ResourceIdTypeAccountPreferences201521Request =
  | (typeof ResourceIdTypeAccountPreferences201521Request)[keyof typeof ResourceIdTypeAccountPreferences201521Request]
  | (string & {});

export const resourceIdTypeAccountPreferences201521RequestSchema: EnumSchema<ResourceIdTypeAccountPreferences201521Request> =
  s.enumOf<ResourceIdTypeAccountPreferences201521Request>(ResourceIdTypeAccountPreferences201521Request);
