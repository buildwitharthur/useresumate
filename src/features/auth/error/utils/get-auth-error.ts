import { AUTH_ERRORS } from "@/features/auth/error/constants/auth-errors";

/** Mensagem para o `?error=` do Auth.js; código desconhecido cai em `Default`. */
export const getAuthError = (code: string | string[] | undefined) => {
  const key = Array.isArray(code) ? code[0] : code;
  return key && key in AUTH_ERRORS
    ? AUTH_ERRORS[key as keyof typeof AUTH_ERRORS]
    : AUTH_ERRORS.Default;
};
