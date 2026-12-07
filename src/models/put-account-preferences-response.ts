import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceIdPreferenceSchema, type ResourceIdPreference } from "./resource-id-preference.js";

export type PutAccountPreferencesResponse = {
  resourceIdPreference?: ResourceIdPreference;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAccountPreferencesResponseSchema: Schema<PutAccountPreferencesResponse> =
  s.object<PutAccountPreferencesResponse>(
    {
      resourceIdPreference: s.optional(s.lazy(() => resourceIdPreferenceSchema)),
      _keysMap: {
        resourceIdPreference: "ResourceIdPreference",
      },
    },
    { additionalProperties: s.json() },
  );
