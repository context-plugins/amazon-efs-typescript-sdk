import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Whether to move files back to primary (Standard) storage after they are accessed in IA or Archive
 * storage. Metadata operations such as listing the contents of a directory don't count as file
 * access events.
 */
export const TransitionToPrimaryStorageClass = {
  After1Access: "AFTER_1_ACCESS",
} as const;
export type TransitionToPrimaryStorageClass =
  | (typeof TransitionToPrimaryStorageClass)[keyof typeof TransitionToPrimaryStorageClass]
  | (string & {});

export const transitionToPrimaryStorageClassSchema: EnumSchema<TransitionToPrimaryStorageClass> =
  s.enumOf<TransitionToPrimaryStorageClass>(TransitionToPrimaryStorageClass);
