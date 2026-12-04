import type { User } from "next-auth";

import { getCurrentUser } from "@/shared/data-access/get-current-user";

/**
 * Usuário da sessão ou lança `UnauthorizedError` quando não há login.
 * Use em server actions e route handlers, onde redirecionar não faz sentido.
 */
export const getOrThrowSession = async (): Promise<User> => {
  const user = await getCurrentUser();
  if (!user)
    throw new Error("Você precisa entrar para continuar.", {
      cause: "UnauthorizedError",
    });

  return user;
};
