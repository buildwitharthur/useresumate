import { cacheLife } from "next/cache";
import type { User } from "next-auth";

import { auth } from "@/shared/lib/auth";

/**
 * Usuário da sessão atual, ou `null` se não houver login.
 *
 * `use cache: private` lê os cookies da sessão e guarda o resultado só no
 * navegador (nunca no cache do servidor). Chamadas repetidas na mesma
 * requisição reaproveitam o resultado. Quem chama precisa estar dentro de um
 * `<Suspense>` ou de uma rota com `loading.tsx`.
 */
export const getCurrentUser = async (): Promise<User | null> => {
  "use cache: private";
  cacheLife("minutes");

  const session = await auth();
  const user = session?.user;
  if (!user?.id) return null;

  return {
    id: user.id,
    name: user.name ?? null,
    email: user.email ?? null,
    image: user.image ?? null,
    credits: user.credits ?? 0,
  };
};
