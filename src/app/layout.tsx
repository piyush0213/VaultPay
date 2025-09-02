import './globals.css';
import { Inter } from 'next/font/google';
import RootClientLayout from './RootClientLayout'; // Import the client wrapper

const inter = Inter({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
});

export const metadata = {
  title: 'VaultPay | Secure Crypto Transfers on The Root Network',
  description: 'VaultPay: Secure crypto transfers, group payments, and smart savings on The Root Network (TRN) blockchain',
  keywords: 'vaultpay, crypto, payments, blockchain, The Root Network, TRN, XRP, DeFi, secure transfers, group payments, Porcini testnet',
  authors: [{ name: 'VaultPay' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </head>
      <body className={`${inter.className} overflow-x-hidden`}>
        <RootClientLayout>
          {children}
        </RootClientLayout>
      </body>
    </html>
  );
}
