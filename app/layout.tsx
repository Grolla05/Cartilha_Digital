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

const SITE_URL = "https://grolla05.github.io/Cartilha_Digital/";
const TITULO = "Campus Aceso · Cartilha Digital";
const DESCRICAO =
  "Esse poste precisa estar aceso agora? Cartilha digital sobre desperdício de energia na iluminação externa do Campus I da PUC-Campinas.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRICAO,
  // Prévia ao compartilhar o link (WhatsApp, Instagram, LinkedIn, X).
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "Campus Aceso",
    title: "Esse poste precisa estar aceso agora?",
    description: DESCRICAO,
  },
  twitter: {
    card: "summary",
    title: "Esse poste precisa estar aceso agora?",
    description: DESCRICAO,
  },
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
