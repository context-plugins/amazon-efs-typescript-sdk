import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Identifies the EFS resource ID preference, either LONG_ID (17 characters) or SHORT_ID (8
 * characters).
 */
export const ResourceIdType = {
  LongId: "LONG_ID",
  ShortId: "SHORT_ID",
} as const;
export type ResourceIdType = (typeof ResourceIdType)[keyof typeof ResourceIdType] | (string & {});

export const resourceIdTypeSchema: EnumSchema<ResourceIdType> = s.enumOf<ResourceIdType>(ResourceIdType);
