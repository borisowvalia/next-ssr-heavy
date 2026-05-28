import type { Metadata } from 'next';
import { ThemeRegistry } from './ThemeRegistry';

export const metadata: Metadata = {
  title: 'next-ssr-heavy',
  description: 'Heavy enterprise-like Next.js SSR benchmark fixture',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
