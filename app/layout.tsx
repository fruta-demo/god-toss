import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GOD — 5분이면 내 가게 모바일 사이트",
  description:
    "테마 고르고 한 줄 적으면, 5분 안에 내 가게 모바일 사이트가 완성됩니다.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
