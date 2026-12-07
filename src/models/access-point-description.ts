import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lifeCycleStateSchema, type LifeCycleState } from "./life-cycle-state.js";
import { posixUserSchema, type PosixUser } from "./posix-user.js";
import { rootDirectorySchema, type RootDirectory } from "./root-directory.js";
import { tagSchema, type Tag } from "./tag.js";

export type AccessPointDescription = {
  /** The opaque string specified in the request to ensure idempotent creation. */
  clientToken?: string;
  /** The name of the access point. This is the value of the Name tag. */
  name?: string;
  /** The tags associated with the access point, presented as an array of Tag objects. */
  tags?: Tag[];
  /** The ID of the access point, assigned by Amazon EFS. */
  accessPointId?: string;
  /** The unique Amazon Resource Name (ARN) associated with the access point. */
  accessPointArn?: string;
  /** The ID of the EFS file system that the access point applies to. */
  fileSystemId?: string;
  posixUser?: PosixUser;
  rootDirectory?: RootDirectory;
  /** Identifies the Amazon Web Services account that owns the access point resource. */
  ownerId?: string;
  /** Identifies the lifecycle phase of the access point. */
  lifeCycleState?: LifeCycleState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessPointDescriptionSchema: Schema<AccessPointDescription> = s.object<AccessPointDescription>(
  {
    clientToken: s.optional(s.string()),
    name: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    accessPointId: s.optional(s.string()),
    accessPointArn: s.optional(s.string()),
    fileSystemId: s.optional(s.string()),
    posixUser: s.optional(s.lazy(() => posixUserSchema)),
    rootDirectory: s.optional(s.lazy(() => rootDirectorySchema)),
    ownerId: s.optional(s.string()),
    lifeCycleState: s.optional(s.lazy(() => lifeCycleStateSchema)),
    _keysMap: {
      clientToken: "ClientToken",
      name: "Name",
      tags: "Tags",
      accessPointId: "AccessPointId",
      accessPointArn: "AccessPointArn",
      fileSystemId: "FileSystemId",
      posixUser: "PosixUser",
      rootDirectory: "RootDirectory",
      ownerId: "OwnerId",
      lifeCycleState: "LifeCycleState",
    },
  },
  { additionalProperties: s.json() },
);
