import type {Metadata} from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { ThreeProvider } from '@/hooks/use-three';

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
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className={cn("font-body antialiased")}>
        <ThreeProvider>
            {children}
        </ThreeProvider>
        <Toaster />
      </body>
    </html>
  );
}
