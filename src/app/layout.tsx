import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "사주 가사 | 사주 기반 가사 생성",
  description: "생년월일과 사주를 바탕으로 나만의 가사를 만들어보세요.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
