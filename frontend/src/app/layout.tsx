import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ApolloWrapper } from '@/components/providers/apollo-provider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'DroneHub - Premium Drone Tools & IoT Devices',
  description: 'Your one-stop shop for professional drone tools, parts, and IoT devices. Quality products for enthusiasts and professionals.',
  keywords: 'drones, drone parts, IoT devices, drone tools, UAV, quadcopter, drone accessories',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ApolloWrapper>
          {children}
        </ApolloWrapper>
      </body>
    </html>
  );
}

