'use client';

import { usePathname } from 'next/navigation';
import Footer from '@/layout/ax-footer/ax-footer';
import Header from '@/layout/ax-header/ax-header';
import Menu from '@/layout/ax-menu/ax-menu';
import PageWrapper from '@/layout/ax-page-wrapper/ax-page-wrapper';

const AUTH_ROUTES = new Set(['/', '/login']);

/** Renders the application chrome for authenticated routes and bare content for auth routes. */
export const AppShell = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const isAuthRoute = AUTH_ROUTES.has(pathname);

  if (isAuthRoute) {
    return <>{children}</>;
  }

  return (
    <div className="ax-app-layout">
      <Menu />
      <Header />
      <PageWrapper>{children}</PageWrapper>
      <Footer />
    </div>
  );
};

export default AppShell;
