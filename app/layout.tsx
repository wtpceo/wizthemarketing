import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WizThePlanning - 유튜브 콘텐츠 기획 전문",
  description: "유튜브 콘텐츠 기획, 채널 운영, 마케팅 전략 컨설팅 서비스",
  keywords: "유튜브, 콘텐츠 기획, 채널 운영, 마케팅, 컨설팅",
  openGraph: {
    title: "WizThePlanning - 유튜브 콘텐츠 기획 전문",
    description: "유튜브 콘텐츠 기획, 채널 운영, 마케팅 전략 컨설팅 서비스",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}