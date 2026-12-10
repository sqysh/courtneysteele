import type { Metadata } from "next";
import { Lexend, Merriweather, Metal_Mania } from "next/font/google";
import "./globals.css";
import RootLayoutWrapper from "./root-layout";
import { GoogleAnalytics } from "@next/third-parties/google";
import { MotionProvider } from "./components/common/MotionProvider";

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
});
const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
});
const metalMania = Metal_Mania({
  weight: ["400"],
  variable: "--font-metalmania",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Courtney Steele | Exclusive Content & Access",
    template: "%s | Courtney Steele",
  },
  description:
    "Get exclusive access to Courtney Steele — behind-the-scenes content, early drops, and everything in between.",
  metadataBase: new URL("https://courtneysteele.com"),
  openGraph: {
    title: "Courtney Steele | Exclusive Content & Access",
    description:
      "Get exclusive access to Courtney Steele — behind-the-scenes content, early drops, and everything in between.",
    url: "https://courtneysteele.com",
    siteName: "Courtney Steele",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Courtney Steele | Exclusive Content & Access",
    description:
      "Get exclusive access to Courtney Steele — behind-the-scenes content, early drops, and everything in between.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${lexend.variable} ${merriweather.variable} ${metalMania.variable} h-full antialiased`}
    >
      <body className={`min-h-full flex flex-col`}>
        <MotionProvider>
          <RootLayoutWrapper>{children}</RootLayoutWrapper>
        </MotionProvider>
      </body>
      <GoogleAnalytics gaId="G-YJDR2VKJ0E" />
    </html>
  );
}
