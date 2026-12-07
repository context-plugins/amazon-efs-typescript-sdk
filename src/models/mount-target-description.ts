import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lifeCycleStateAmazonElasticFileSystemMountTargetsApiSchema,
  type LifeCycleStateAmazonElasticFileSystemMountTargetsApi,
} from "./life-cycle-state-amazon-elastic-file-system-mount-targets-api.js";

export type MountTargetDescription = {
  /** Amazon Web Services account ID that owns the resource. */
  ownerId?: string;
  /** System-assigned mount target ID. */
  mountTargetId: string;
  /** The ID of the file system for which the mount target is intended. */
  fileSystemId: string;
  /** The ID of the mount target's subnet. */
  subnetId: string;
  /** Lifecycle state of the mount target. */
  lifeCycleState: LifeCycleStateAmazonElasticFileSystemMountTargetsApi;
  /** Address at which the file system can be mounted by using the mount target. */
  ipAddress?: string;
  /** The IPv6 address for the mount target. */
  ipv6Address?: string;
  /** The ID of the network interface that Amazon EFS created when it created the mount target. */
  networkInterfaceId?: string;
  /**
   * The unique and consistent identifier of the Availability Zone that the mount target resides in.
   * For example, use1-az1 is an AZ ID for the us-east-1 Region and it has the same location in
   * every Amazon Web Services account.
   */
  availabilityZoneId?: string;
  /**
   * The name of the Availability Zone in which the mount target is located. Availability Zones are
   * independently mapped to names for each Amazon Web Services account. For example, the
   * Availability Zone us-east-1a for your Amazon Web Services account might not be the same
   * location as us-east-1a for another Amazon Web Services account.
   */
  availabilityZoneName?: string;
  /** The virtual private cloud (VPC) ID that the mount target is configured in. */
  vpcId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mountTargetDescriptionSchema: Schema<MountTargetDescription> = s.object<MountTargetDescription>(
  {
    ownerId: s.optional(s.string()),
    mountTargetId: s.string(),
    fileSystemId: s.string(),
    subnetId: s.string(),
    lifeCycleState: lifeCycleStateAmazonElasticFileSystemMountTargetsApiSchema,
    ipAddress: s.optional(s.string()),
    ipv6Address: s.optional(s.string()),
    networkInterfaceId: s.optional(s.string()),
    availabilityZoneId: s.optional(s.string()),
    availabilityZoneName: s.optional(s.string()),
    vpcId: s.optional(s.string()),
    _keysMap: {
      ownerId: "OwnerId",
      mountTargetId: "MountTargetId",
      fileSystemId: "FileSystemId",
      subnetId: "SubnetId",
      lifeCycleState: "LifeCycleState",
      ipAddress: "IpAddress",
      ipv6Address: "Ipv6Address",
      networkInterfaceId: "NetworkInterfaceId",
      availabilityZoneId: "AvailabilityZoneId",
      availabilityZoneName: "AvailabilityZoneName",
      vpcId: "VpcId",
    },
  },
  { additionalProperties: s.json() },
);
