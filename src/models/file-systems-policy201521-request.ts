import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FileSystemsPolicy201521Request = {
  /**
   * The FileSystemPolicy that you're creating. Accepts a JSON formatted policy definition. EFS file
   * system policies have a 20,000 character limit. To find out more about the elements that make up
   * a file system policy, see Resource-based policies within Amazon EFS.
   */
  policy: string;
  /**
   * (Optional) A boolean that specifies whether or not to bypass the FileSystemPolicy lockout
   * safety check. The lockout safety check determines whether the policy in the request will lock
   * out, or prevent, the IAM principal that is making the request from making future
   * PutFileSystemPolicy requests on this file system. Set BypassPolicyLockoutSafetyCheck to True
   * only when you intend to prevent the IAM principal that is making the request from making
   * subsequent PutFileSystemPolicy requests on this file system. The default value is False.
   */
  bypassPolicyLockoutSafetyCheck?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fileSystemsPolicy201521RequestSchema: Schema<FileSystemsPolicy201521Request> =
  s.object<FileSystemsPolicy201521Request>(
    {
      policy: s.string(),
      bypassPolicyLockoutSafetyCheck: s.optional(s.boolean()),
      _keysMap: {
        policy: "Policy",
        bypassPolicyLockoutSafetyCheck: "BypassPolicyLockoutSafetyCheck",
      },
    },
    { additionalProperties: s.json() },
  );
