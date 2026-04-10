import { DM_Sans, Outfit } from 'next/font/google';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata = {
  title: '회사 일정 | Company Schedule',
  description: '2025년 12월 주요 회사 일정을 한눈에 확인하세요.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body className={`${dmSans.variable} ${outfit.variable}`}>
        {children}
      </body>
    </html>
  );
}
