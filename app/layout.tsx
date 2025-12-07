import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'sprint-planning-generate-sprint-plans-1',
  description: 'Sprint Planning Generate Sprint Plans',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
