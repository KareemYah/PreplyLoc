import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'PreplyLoc',
  description: 'Local tutoring marketplace',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
