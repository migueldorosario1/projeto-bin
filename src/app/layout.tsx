import type { Metadata, Viewport } from "next";
import { Noto_Sans, Noto_Serif } from "next/font/google";
import "./globals.css";
import { BinAppProvider } from "@/components/BinAppContext";
import { AppShell } from "@/components/AppShell";

const notoSans = Noto_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans",
  display: "swap"
});

const notoSerif = Noto_Serif({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-noto-serif",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Bin (binxd.com) — Cinema do Sul Global, Tiro de Canhão, GSFF & Revista Bin",
  description:
    "Plataforma social, crítica e revista digital de cinema voltada ao Sul Global em 8 idiomas com RTL nativo, motor Tiro de Canhão e transparência semanal para o Global South Film Festival.",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon.svg" }
};

export const viewport: Viewport = {
  themeColor: "#1B1410",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt" dir="ltr" data-theme="cinema" className={`${notoSans.variable} ${notoSerif.variable}`}>
      <body className="font-sans min-h-screen antialiased selection:bg-[#F2A93B] selection:text-[#1B1410]">
        <BinAppProvider>
          <AppShell>{children}</AppShell>
        </BinAppProvider>
      </body>
    </html>
  );
}
