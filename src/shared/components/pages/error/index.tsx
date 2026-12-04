import { StatusPage } from "@/shared/components/layouts/status";

export const ErrorPage = () => (
  <StatusPage
    code="Erro 500"
    title="Algo deu errado"
    description="Não conseguimos carregar esta página. Recarregue ou tente de novo em alguns minutos."
  />
);
