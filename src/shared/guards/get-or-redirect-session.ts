import { redirect } from "next/navigation";

import type { User } from "next-auth";

import { SIGN_IN_PATH } from "@/shared/constants/routes";
import { getCurrentUser } from "@/shared/data-access/get-current-user";

/**
 * Usuário da sessão ou redireciona para `path` quando não há login.
 * Use em páginas e layouts protegidos.
 */
export const getOrRedirectSession = async (
  path = SIGN_IN_PATH,
): Promise<User> => {
  const user = await getCurrentUser();
  if (!user) redirect(path);

  return user;
};
