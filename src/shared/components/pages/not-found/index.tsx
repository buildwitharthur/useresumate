import { StatusPage } from "@/shared/components/layouts/status";

export const NotFoundPage = () => (
  <StatusPage
    code="Erro 404"
    title="Página não encontrada"
    description="O endereço pode ter mudado ou não existe mais. Confira o link ou volte para o início."
  />
);
