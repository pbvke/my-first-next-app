import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'Мой первый блог',
  description: 'Учебный блог на Next.js',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>
        <header className="siteHeader">
          <Link className="brand" href="/">Мой блог</Link>
          <nav aria-label="Основная навигация">
            <Link href="/">Главная</Link>
            <Link href="/about">О проекте</Link>
          </nav>
        </header>
        {children}
        <footer className="siteFooter">Учебный проект на Next.js</footer>
      </body>
    </html>
  );
}
