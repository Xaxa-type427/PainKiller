import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "EDUVERSE — Tools untuk belajar dan berkembang",
    template: "%s | EDUVERSE",
  },
  description: "Ekosistem tools pendidikan untuk pelajar, mahasiswa, dan siapa pun yang ingin terus belajar.",
  applicationName: "EDUVERSE",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
