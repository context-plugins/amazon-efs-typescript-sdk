import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessPointDescriptionSchema, type AccessPointDescription } from "./access-point-description.js";

export type DescribeAccessPointsResponse = {
  /** An array of access point descriptions. */
  accessPoints?: AccessPointDescription[];
  /**
   * Present if there are more access points than returned in the response. You can use the
   * NextMarker in the subsequent request to fetch the additional descriptions.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAccessPointsResponseSchema: Schema<DescribeAccessPointsResponse> =
  s.object<DescribeAccessPointsResponse>(
    {
      accessPoints: s.optional(s.array(s.lazy(() => accessPointDescriptionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        accessPoints: "AccessPoints",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
