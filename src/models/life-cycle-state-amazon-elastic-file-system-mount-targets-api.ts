import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Lifecycle state of the mount target. */
export const LifeCycleStateAmazonElasticFileSystemMountTargetsApi = {
  Creating: "creating",
  Available: "available",
  Updating: "updating",
  Deleting: "deleting",
  Deleted: "deleted",
  Error: "error",
} as const;
export type LifeCycleStateAmazonElasticFileSystemMountTargetsApi =
  | (typeof LifeCycleStateAmazonElasticFileSystemMountTargetsApi)[keyof typeof LifeCycleStateAmazonElasticFileSystemMountTargetsApi]
  | (string & {});

export const lifeCycleStateAmazonElasticFileSystemMountTargetsApiSchema: EnumSchema<LifeCycleStateAmazonElasticFileSystemMountTargetsApi> =
  s.enumOf<LifeCycleStateAmazonElasticFileSystemMountTargetsApi>(
    LifeCycleStateAmazonElasticFileSystemMountTargetsApi,
  );
