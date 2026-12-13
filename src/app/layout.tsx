import type { Metadata } from "next";
import "./globals.css";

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
      <body>{children}</body>
    </html>
  );
}
