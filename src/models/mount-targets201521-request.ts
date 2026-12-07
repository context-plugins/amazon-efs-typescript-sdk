import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipAddressTypeSchema, type IpAddressType } from "./ip-address-type.js";

export type MountTargets201521Request = {
  /** The ID of the file system for which to create the mount target. */
  fileSystemId: string;
  /**
   * The ID of the subnet to add the mount target in. For One Zone file systems, use the subnet that
   * is associated with the file system's Availability Zone.
   */
  subnetId: string;
  /**
   * If the IP address type for the mount target is IPv4, then specify the IPv4 address within the
   * address range of the specified subnet.
   */
  ipAddress?: string;
  /**
   * If the IP address type for the mount target is IPv6, then specify the IPv6 address within the
   * address range of the specified subnet.
   */
  ipv6Address?: string;
  /**
   * Specify the type of IP address of the mount target you are creating. Options are IPv4, dual
   * stack, or IPv6. If you don’t specify an IpAddressType, then IPv4 is used. IPV4_ONLY – Create
   * mount target with IPv4 only subnet or dual-stack subnet. DUAL_STACK – Create mount target with
   * dual-stack subnet. IPV6_ONLY – Create mount target with IPv6 only subnet. Creating IPv6 mount
   * target only ENI in dual-stack subnet is not supported.
   */
  ipAddressType?: IpAddressType;
  /**
   * VPC security group IDs, of the form sg-xxxxxxxx. These must be for the same VPC as the subnet
   * specified. The maximum number of security groups depends on account quota. For more
   * information, see Amazon VPC Quotas in the Amazon VPC User Guide (see the Security Groups
   * table).
   */
  securityGroups?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mountTargets201521RequestSchema: Schema<MountTargets201521Request> =
  s.object<MountTargets201521Request>(
    {
      fileSystemId: s.string(),
      subnetId: s.string(),
      ipAddress: s.optional(s.string()),
      ipv6Address: s.optional(s.string()),
      ipAddressType: s.optional(s.lazy(() => ipAddressTypeSchema)),
      securityGroups: s.optional(s.array(s.string())),
      _keysMap: {
        fileSystemId: "FileSystemId",
        subnetId: "SubnetId",
        ipAddress: "IpAddress",
        ipv6Address: "Ipv6Address",
        ipAddressType: "IpAddressType",
        securityGroups: "SecurityGroups",
      },
    },
    { additionalProperties: s.json() },
  );
