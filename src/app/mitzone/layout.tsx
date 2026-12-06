import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import styles from './legal.module.css';

export const metadata: Metadata = {
  robots: { index: false, follow: true }
};

export default function MitzoneLegalLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={styles.body}>
        <main className={styles.page}>
          <p className={styles.brand}>Mitzone</p>
          {children}
        </main>
      </body>
    </html>
  );
}
