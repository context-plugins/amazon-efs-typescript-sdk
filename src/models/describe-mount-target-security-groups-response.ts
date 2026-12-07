import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeMountTargetSecurityGroupsResponse = {
  /** An array of security groups. */
  securityGroups: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeMountTargetSecurityGroupsResponseSchema: Schema<DescribeMountTargetSecurityGroupsResponse> =
  s.object<DescribeMountTargetSecurityGroupsResponse>(
    {
      securityGroups: s.array(s.string()),
      _keysMap: {
        securityGroups: "SecurityGroups",
      },
    },
    { additionalProperties: s.json() },
  );
