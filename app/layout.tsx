// app/layout.tsx

import type React from "react";
import { Lora, Montserrat } from "next/font/google"; // 1. Importamos as novas fontes
import "./globals.css";
import AuthProvider from "@/components/auth-provider";
import { Toaster } from "@/components/ui/toaster";

// 2. Configuramos a nova fonte para títulos (serif)
const lora = Lora({
  subsets: ["latin"],
  variable: "--font-serif", // Atribuímos à variável --font-serif
  display: "swap",
});

// 3. Configuramos a nova fonte para o corpo do texto (sans-serif)
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-sans", // Atribuímos à variável --font-sans
  display: "swap",
});

export const metadata = {
  title: "Rancho AFG - Aulas de Equitação",
  description:
    "Agende sua experiência no Rancho AFG e descubra a paixão por cavalgar",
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
    <html lang="pt-BR" className={`${lora.variable} ${montserrat.variable}`}>
      <body>
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
