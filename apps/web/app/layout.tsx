import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "@/components/providers"; // Ton fichier providers.tsx existant
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LabCare Open",
  description: "Système de Gestion de Laboratoire",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}