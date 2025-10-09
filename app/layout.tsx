import type React from "react";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/components/auth-provider";
import { Metadata } from "next";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rancho AFG - Aulas de Equitação",
  description:
    "Agende sua experiência no Rancho AFG e descubra a paixão por cavalgar",
  generator: "v0.app",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${lato.variable}`}>
      <body>
        <AuthProvider> {children}</AuthProvider>
      </body>
    </html>
  );
}
