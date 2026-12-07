import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceIdPreferenceSchema, type ResourceIdPreference } from "./resource-id-preference.js";

export type DescribeAccountPreferencesResponse = {
  resourceIdPreference?: ResourceIdPreference;
  /**
   * Present if there are more records than returned in the response. You can use the NextToken in
   * the subsequent request to fetch the additional descriptions.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAccountPreferencesResponseSchema: Schema<DescribeAccountPreferencesResponse> =
  s.object<DescribeAccountPreferencesResponse>(
    {
      resourceIdPreference: s.optional(s.lazy(() => resourceIdPreferenceSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        resourceIdPreference: "ResourceIdPreference",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
