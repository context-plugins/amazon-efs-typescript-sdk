import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { transitionToArchiveSchema, type TransitionToArchive } from "./transition-to-archive.js";
import { transitionToIaSchema, type TransitionToIa } from "./transition-to-ia.js";
import {
  transitionToPrimaryStorageClassSchema,
  type TransitionToPrimaryStorageClass,
} from "./transition-to-primary-storage-class.js";

export type LifecyclePolicy = {
  /**
   * The number of days after files were last accessed in primary storage (the Standard storage
   * class) at which to move them to Infrequent Access (IA) storage. Metadata operations such as
   * listing the contents of a directory don't count as file access events.
   */
  transitionToIa?: TransitionToIa;
  /**
   * Whether to move files back to primary (Standard) storage after they are accessed in IA or
   * Archive storage. Metadata operations such as listing the contents of a directory don't count as
   * file access events.
   */
  transitionToPrimaryStorageClass?: TransitionToPrimaryStorageClass;
  /**
   * The number of days after files were last accessed in primary storage (the Standard storage
   * class) at which to move them to Archive storage. Metadata operations such as listing the
   * contents of a directory don't count as file access events.
   */
  transitionToArchive?: TransitionToArchive;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecyclePolicySchema: Schema<LifecyclePolicy> = s.object<LifecyclePolicy>(
  {
    transitionToIa: s.optional(s.lazy(() => transitionToIaSchema)),
    transitionToPrimaryStorageClass: s.optional(s.lazy(() => transitionToPrimaryStorageClassSchema)),
    transitionToArchive: s.optional(s.lazy(() => transitionToArchiveSchema)),
    _keysMap: {
      transitionToIa: "TransitionToIA",
      transitionToPrimaryStorageClass: "TransitionToPrimaryStorageClass",
      transitionToArchive: "TransitionToArchive",
    },
  },
  { additionalProperties: s.json() },
);
