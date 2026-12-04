import { redirect } from "next/navigation";
import type { PropsWithChildren } from "react";

export default ({ children }: PropsWithChildren) => {
  const isAuthenticated = true;

  if (!isAuthenticated) {
    redirect("/sign-in");
  }

  return children;
};
