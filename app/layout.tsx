import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "집찾기 역제안 | HomeBid",
  description: "조건 기반 부동산 매물 역제안 MVP 데모",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
