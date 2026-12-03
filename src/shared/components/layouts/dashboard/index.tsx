type DashboardLayoutProps = {
  children: React.ReactNode;
  user: null;
};

export const DashboardLayout = ({ children, user }: DashboardLayoutProps) => {
  return (
    <div>
      DashboardLayout
      {children}
    </div>
  );
};
