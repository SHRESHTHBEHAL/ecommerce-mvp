import '../../styles/globals.css';
import SiteHeaderAppRouter from '@/components/SiteHeaderAppRouter';
import SiteFooter from '@/components/SiteFooter';

export const metadata = {
  title: 'E-commerce Store',
  description: 'Browse our amazing product catalog',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="page-shell">
          <SiteHeaderAppRouter />
          <main className="page-main">
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
