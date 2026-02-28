import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { jsonError } from "@/utils/response";
import type { SessionUser } from "@/types/user";

interface GetUserSessionOptions {
  required?: boolean;
}

export async function getUserSession(
  options: { required: true },
): Promise<{ user: SessionUser; response: null } | { user: null; response: Response }>;
export async function getUserSession(
  options?: GetUserSessionOptions,
): Promise<{ user: SessionUser | null; response: null }>;
export async function getUserSession(options: GetUserSessionOptions = {}) {
  const session = await getServerSession(authOptions);
  const user = (session?.user || null) as SessionUser | null;

  if (!user && options.required) {
    return { user: null, response: jsonError("Unauthorized", 401) };
  }

  return { user, response: null };
}
