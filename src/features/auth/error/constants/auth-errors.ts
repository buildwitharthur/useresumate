type AuthErrorMessage = {
  title: string;
  description: string;
};

/**
 * Mensagens para os códigos que o Auth.js envia em `?error=` para a página de
 * erro (`pages.error`). Qualquer outro código cai em `Default`.
 */
export const authErrors = {
  Verification: {
    title: "Link expirado ou já usado",
    description:
      "Links de acesso valem por 24 horas e só funcionam uma vez. Peça um novo link para entrar.",
  },
  AccessDenied: {
    title: "Acesso negado",
    description:
      "Esta conta não tem permissão para entrar. Se achar que é um engano, tente com outro e-mail.",
  },
  Configuration: {
    title: "Login indisponível",
    description:
      "Tivemos um problema do nosso lado. Tente de novo em alguns minutos.",
  },
  Default: {
    title: "Não foi possível entrar",
    description: "Algo deu errado durante o login. Tente de novo.",
  },
} satisfies Record<string, AuthErrorMessage>;

export const getAuthError = (code: string | string[] | undefined) => {
  const key = Array.isArray(code) ? code[0] : code;
  return key && key in authErrors
    ? authErrors[key as keyof typeof authErrors]
    : authErrors.Default;
};
