import AuthLayout from "@/shared/components/layouts/auth";
import { PropsWithChildren } from "react";

export default ({ children }: PropsWithChildren) => {
  return <AuthLayout>{children}</AuthLayout>;
};
