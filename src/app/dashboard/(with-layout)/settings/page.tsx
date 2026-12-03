import type { Metadata } from "next";
import SettingsPage from "@/features/settings/components/pages";

export const metadata: Metadata = {
  title: "Configuracoes",
  description: "Gerencie suas preferencias e informacoes da conta.",
  robots: { index: false, follow: false },
};

export default SettingsPage;
