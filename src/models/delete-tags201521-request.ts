import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTags201521Request = {
  /** A list of tag keys to delete. */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTags201521RequestSchema: Schema<DeleteTags201521Request> =
  s.object<DeleteTags201521Request>(
    {
      tagKeys: s.array(s.string()),
      _keysMap: {
        tagKeys: "TagKeys",
      },
    },
    { additionalProperties: s.json() },
  );
