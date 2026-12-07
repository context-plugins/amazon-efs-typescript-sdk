import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MountTargetsSecurityGroups201521Request = {
  /** An array of VPC security group IDs. */
  securityGroups?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mountTargetsSecurityGroups201521RequestSchema: Schema<MountTargetsSecurityGroups201521Request> =
  s.object<MountTargetsSecurityGroups201521Request>(
    {
      securityGroups: s.optional(s.array(s.string())),
      _keysMap: {
        securityGroups: "SecurityGroups",
      },
    },
    { additionalProperties: s.json() },
  );
