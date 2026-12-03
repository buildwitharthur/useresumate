import { redirect } from "next/navigation";
import { PropsWithChildren } from "react";

export default ({ children }: PropsWithChildren) => {
  const isAuthenticated = false; // Replace with your authentication logic

  if (isAuthenticated) {
    redirect("/resumes"); // Redirect to authenticated page
  }

  return children;
};
