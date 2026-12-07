import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Identifies the lifecycle phase of the access point. */
export const LifeCycleState = {
  Creating: "creating",
  Available: "available",
  Updating: "updating",
  Deleting: "deleting",
  Deleted: "deleted",
  Error: "error",
} as const;
export type LifeCycleState = (typeof LifeCycleState)[keyof typeof LifeCycleState] | (string & {});

export const lifeCycleStateSchema: EnumSchema<LifeCycleState> = s.enumOf<LifeCycleState>(LifeCycleState);
