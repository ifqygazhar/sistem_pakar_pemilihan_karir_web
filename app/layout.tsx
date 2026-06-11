import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sistem Pakar Karir Kerja",
  description:
    "Aplikasi sistem pakar untuk membantu siswa SMA/SMK menemukan rekomendasi karir kerja berdasarkan kepribadian RIASEC.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
