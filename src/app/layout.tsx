import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono, Orbitron, Gasoek_One } from "next/font/google";
import "./globals.css";
import { SITE_META } from "@/data/site";
import { ModalProvider } from "@/components/ModalContext";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ModalHost } from "@/components/ModalHost";
import { ScrollAnimator } from "@/components/ScrollReveal";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const geistMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-geist-mono",
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-orbitron",
  display: "swap",
});

const gasoekOne = Gasoek_One({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-gasoek",
  display: "swap",
});

export const metadata: Metadata = {
  title: SITE_META.title,
  description: SITE_META.description,
  icons: {
    icon: "/favicon.png",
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
      className={`${inter.variable} ${geistMono.variable} ${orbitron.variable} ${gasoekOne.variable}`}
    >
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <ModalProvider>
          <ScrollAnimator />
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <ModalHost />
        </ModalProvider>
      </body>
    </html>
  );
}
