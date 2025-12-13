import type {Metadata} from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { ThreeProvider } from '@/hooks/use-three';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';

export const metadata: Metadata = {
  title: 'IncentiveFi - The Premier Marketplace for DeFi Claims',
  description: 'Trade, liquidate, or claim value from your DeFi positions. IncentiveFi connects you with a secondary market for DeFi assets, featuring interactive 3D characters and dynamic visualizations.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn(GeistSans.variable, GeistMono.variable, "scroll-smooth")}>
      <body className="antialiased">
        <ThreeProvider>
            {children}
        </ThreeProvider>
        <Toaster />
      </body>
    </html>
  );
}
