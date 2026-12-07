import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { posixUserSchema, type PosixUser } from "./posix-user.js";
import { rootDirectorySchema, type RootDirectory } from "./root-directory.js";
import { tagSchema, type Tag } from "./tag.js";

export type AccessPoints201521Request = {
  /** A string of up to 64 ASCII characters that Amazon EFS uses to ensure idempotent creation. */
  clientToken: string;
  /**
   * Creates tags associated with the access point. Each tag is a key-value pair, each key must be
   * unique. For more information, see Tagging Amazon Web Services resources in the Amazon Web
   * Services General Reference Guide.
   */
  tags?: Tag[];
  /** The ID of the EFS file system that the access point provides access to. */
  fileSystemId: string;
  posixUser?: PosixUser;
  rootDirectory?: RootDirectory;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessPoints201521RequestSchema: Schema<AccessPoints201521Request> =
  s.object<AccessPoints201521Request>(
    {
      clientToken: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      fileSystemId: s.string(),
      posixUser: s.optional(s.lazy(() => posixUserSchema)),
      rootDirectory: s.optional(s.lazy(() => rootDirectorySchema)),
      _keysMap: {
        clientToken: "ClientToken",
        tags: "Tags",
        fileSystemId: "FileSystemId",
        posixUser: "PosixUser",
        rootDirectory: "RootDirectory",
      },
    },
    { additionalProperties: s.json() },
  );
