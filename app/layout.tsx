import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Matemática do Saber | Prof. Raul Novak",
  description:
    "Site oficial do Matemática do Saber com aulas gratuitas, listas em PDF com gabarito, Curso Base Forte e Mentoria Individual Online: https://matematicadosaber.com.br/",
  alternates: {
    canonical: "https://matematicadosaber.com.br/",
  },
  robots: { index: false, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
