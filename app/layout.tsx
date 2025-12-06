import type { Metadata } from "next";
import { Noto_Sans_SC } from "next/font/google";
import "./globals.css";

const notoSansSC = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  variable: '--font-noto-sans-sc',
});

export const metadata: Metadata = {
  title: "Wanderlust AI - 智能旅行规划师",
  description: "秒速规划您的梦幻之旅",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={notoSansSC.className} suppressHydrationWarning>{children}</body>
    </html>
  );
}
