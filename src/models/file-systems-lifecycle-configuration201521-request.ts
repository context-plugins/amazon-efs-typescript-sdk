import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lifecyclePolicySchema, type LifecyclePolicy } from "./lifecycle-policy.js";

export type FileSystemsLifecycleConfiguration201521Request = {
  /**
   * An array of LifecyclePolicy objects that define the file system's LifecycleConfiguration
   * object. A LifecycleConfiguration object informs lifecycle management of the following:
   * TransitionToIA – When to move files in the file system from primary storage (Standard storage
   * class) into the Infrequent Access (IA) storage. TransitionToArchive – When to move files in the
   * file system from their current storage class (either IA or Standard storage) into the Archive
   * storage. File systems cannot transition into Archive storage before transitioning into IA
   * storage. Therefore, TransitionToArchive must eithe
   */
  lifecyclePolicies: LifecyclePolicy[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileSystemsLifecycleConfiguration201521RequestSchema: Schema<FileSystemsLifecycleConfiguration201521Request> =
  s.object<FileSystemsLifecycleConfiguration201521Request>(
    {
      lifecyclePolicies: s.array(s.lazy(() => lifecyclePolicySchema)),
      _keysMap: {
        lifecyclePolicies: "LifecyclePolicies",
      },
    },
    { additionalProperties: s.json() },
  );
