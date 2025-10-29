import { ReactNode } from 'react';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';

interface PageShellProps {
  children: ReactNode;
}

export default function PageShell({ children }: PageShellProps) {
  return (
    <div className="page-shell">
      <SiteHeader />
      <main className="page-main">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
