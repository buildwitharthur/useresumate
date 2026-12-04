import { redirect } from "next/navigation";

import {
  type CurrentUser,
  getCurrentUser,
} from "@/shared/data-access/get-current-user";

/**
 * Usuário da sessão ou redireciona para `path` quando não há login.
 * Use em páginas e layouts protegidos.
 */
export const getOrRedirectSession = async (
  path = "/auth/sign-in",
): Promise<CurrentUser> => {
  const user = await getCurrentUser();
  if (!user) redirect(path);

  return user;
};
