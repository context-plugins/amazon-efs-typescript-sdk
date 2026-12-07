import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The lifecycle phase of the file system. */
export const LifeCycleStateAmazonElasticFileSystemFilesystemsApi = {
  Creating: "creating",
  Available: "available",
  Updating: "updating",
  Deleting: "deleting",
  Deleted: "deleted",
  Error: "error",
} as const;
export type LifeCycleStateAmazonElasticFileSystemFilesystemsApi =
  | (typeof LifeCycleStateAmazonElasticFileSystemFilesystemsApi)[keyof typeof LifeCycleStateAmazonElasticFileSystemFilesystemsApi]
  | (string & {});

export const lifeCycleStateAmazonElasticFileSystemFilesystemsApiSchema: EnumSchema<LifeCycleStateAmazonElasticFileSystemFilesystemsApi> =
  s.enumOf<LifeCycleStateAmazonElasticFileSystemFilesystemsApi>(
    LifeCycleStateAmazonElasticFileSystemFilesystemsApi,
  );
