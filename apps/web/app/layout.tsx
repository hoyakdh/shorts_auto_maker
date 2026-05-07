import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/sidebar";

export const metadata: Metadata = {
  title: "Shorts Preview Factory",
  description: "다채널 콘텐츠 프리뷰 자동 제작 CMS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <div className="min-h-screen lg:grid lg:grid-cols-[260px_1fr]">
          <Sidebar />
          <main className="min-w-0 px-5 py-6 lg:px-8">{children}</main>
        </div>
      </body>
    </html>
  );
}
