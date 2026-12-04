import { LoadingPage } from "@/shared/components/pages/loading";

// Envolve tudo abaixo do layout raiz em Suspense, inclusive os layouts que
// leem a sessão (ex.: /dashboard).
export default LoadingPage;
