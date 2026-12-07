import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  replicationConfigurationDescriptionSchema,
  type ReplicationConfigurationDescription,
} from "./replication-configuration-description.js";

export type DescribeReplicationConfigurationsResponse = {
  /** The collection of replication configurations that is returned. */
  replications?: ReplicationConfigurationDescription[];
  /**
   * You can use the NextToken from the previous response in a subsequent request to fetch the
   * additional descriptions.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReplicationConfigurationsResponseSchema: Schema<DescribeReplicationConfigurationsResponse> =
  s.object<DescribeReplicationConfigurationsResponse>(
    {
      replications: s.optional(s.array(s.lazy(() => replicationConfigurationDescriptionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        replications: "Replications",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
