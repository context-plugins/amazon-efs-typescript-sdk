import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the type of IP address of the mount target you are creating. Options are IPv4, dual
 * stack, or IPv6. If you don’t specify an IpAddressType, then IPv4 is used. IPV4_ONLY – Create
 * mount target with IPv4 only subnet or dual-stack subnet. DUAL_STACK – Create mount target with
 * dual-stack subnet. IPV6_ONLY – Create mount target with IPv6 only subnet. Creating IPv6 mount
 * target only ENI in dual-stack subnet is not supported.
 */
export const IpAddressType = {
  Ipv4Only: "IPV4_ONLY",
  Ipv6Only: "IPV6_ONLY",
  DualStack: "DUAL_STACK",
} as const;
export type IpAddressType = (typeof IpAddressType)[keyof typeof IpAddressType] | (string & {});

export const ipAddressTypeSchema: EnumSchema<IpAddressType> = s.enumOf<IpAddressType>(IpAddressType);
