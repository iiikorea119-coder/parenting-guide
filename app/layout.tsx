import type { Metadata } from "next";
import "./globals.css";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { Header } from "@/components/layout/Header";

export const metadata: Metadata = {
  title: {
    default: "우리 집 맞춤형 AI 육아·생활 도우미",
    template: "%s | 우리 집 맞춤형 AI 육아·생활 도우미"
  },
  description: "가족을 위한 공감 중심의 AI 육아 조언 서비스. 아이의 연령과 상황에 맞는 개인화된 조언을 받으세요.",
  keywords: [
    "육아",
    "아이",
    "부모",
    "육아 조언",
    "AI 육아 상담",
    "가족 상담",
    "육아 도움",
    "아이 양육",
    "부모 도우미",
    "육아 정보"
  ],
  authors: [{ name: "Parenting Guide Team" }],
  creator: "Parenting Guide",
  publisher: "Parenting Guide",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "https://parenting-guide.vercel.app",
    title: "우리 집 맞춤형 AI 육아·생활 도우미",
    description: "가족을 위한 공감 중심의 AI 육아 조언 서비스. 아이의 연령과 상황에 맞는 개인화된 조언을 받으세요.",
    siteName: "우리 집 맞춤형 AI 육아·생활 도우미",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "우리 집 맞춤형 AI 육아·생활 도우미",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "우리 집 맞춤형 AI 육아·생활 도우미",
    description: "가족을 위한 공감 중심의 AI 육아 조언 서비스. 아이의 연령과 상황에 맞는 개인화된 조언을 받으세요.",
    images: ["/og-image.jpg"],
    creator: "@parenting_guide",
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
  metadataBase: new URL("https://parenting-guide.vercel.app"),
};

/**
 * 루트 레이아웃 컴포넌트
 * 모든 페이지에 공통으로 적용되는 레이아웃
 */
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // 사용자 인증 상태 확인
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  // 로그인 페이지와 홈페이지에서는 헤더를 표시하지 않음
  const showHeader = user !== null;

  return (
    <html lang="ko">
      <body className="antialiased">
        {showHeader && <Header />}
        {children}
      </body>
    </html>
  );
}
