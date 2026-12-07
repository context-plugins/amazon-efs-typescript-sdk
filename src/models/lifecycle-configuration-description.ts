import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lifecyclePolicySchema, type LifecyclePolicy } from "./lifecycle-policy.js";

export type LifecycleConfigurationDescription = {
  /**
   * An array of lifecycle management policies. EFS supports a maximum of one policy per file
   * system.
   */
  lifecyclePolicies?: LifecyclePolicy[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lifecycleConfigurationDescriptionSchema: Schema<LifecycleConfigurationDescription> =
  s.object<LifecycleConfigurationDescription>(
    {
      lifecyclePolicies: s.optional(s.array(s.lazy(() => lifecyclePolicySchema))),
      _keysMap: {
        lifecyclePolicies: "LifecyclePolicies",
      },
    },
    { additionalProperties: s.json() },
  );
