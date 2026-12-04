import "next-auth";

/**
 * Estende o usuário do Auth.js com o que o app usa. Com sessão no banco, o
 * `auth()` do servidor devolve a linha inteira de `users`, então `credits`
 * já vem preenchido. Importe com `import type { User } from "next-auth"`.
 */
declare module "next-auth" {
  interface User {
    id: string;
    /** Saldo de créditos: cada um gera um PDF. */
    credits: number;
  }
}
