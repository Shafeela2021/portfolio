import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shafeela B. Rajamohamed | Enterprise QA & Automation Leader',
  description: 'Professional portfolio for Shafeela Rajamohamed, Senior Software Development Engineer in Test specializing in enterprise automation, data quality, cloud pipelines, and GenAI-enabled reliability.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
