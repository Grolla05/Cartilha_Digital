import type { Metadata, Viewport } from "next";
import { Anton, Montserrat } from "next/font/google";
import { MotionProvider } from "@/components/Motion";
import Analytics from "@/components/Analytics";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const montserrat = Montserrat({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Campus Aceso · Cartilha Digital",
  description:
    "Esse poste precisa estar aceso agora? Cartilha digital sobre desperdício de energia na iluminação externa do Campus I da PUC-Campinas.",
};

export const viewport: Viewport = {
  themeColor: "#F2F2F2",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${anton.variable} ${montserrat.variable}`}>
      <body>
        <MotionProvider>{children}</MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
