import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "求人シェアリングプラットフォーム",
  description: "人材紹介会社向け求人データベースシェアリングサービス",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
