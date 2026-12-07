import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ResourceTags201521Request = {
  /** An array of Tag objects to add. Each Tag object is a key-value pair. */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceTags201521RequestSchema: Schema<ResourceTags201521Request> =
  s.object<ResourceTags201521Request>(
    {
      tags: s.array(s.lazy(() => tagSchema)),
      _keysMap: {
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
