import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '변승아의 오답노트',
  description: '문제 사진을 업로드하면 AI가 유사 문제를 만들어드려요!',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
