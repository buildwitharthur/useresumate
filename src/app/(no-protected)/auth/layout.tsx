import type { PropsWithChildren } from "react";
import AuthLayout from "@/shared/components/layouts/auth";

export default ({ children }: PropsWithChildren) => {
  return <AuthLayout>{children}</AuthLayout>;
};
