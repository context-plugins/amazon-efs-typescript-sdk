import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Resource = {
  FileSystem: "FILE_SYSTEM",
  MountTarget: "MOUNT_TARGET",
} as const;
export type Resource = (typeof Resource)[keyof typeof Resource] | (string & {});

export const resourceSchema: EnumSchema<Resource> = s.enumOf<Resource>(Resource);
