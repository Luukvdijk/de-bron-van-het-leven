import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "De Bron van het Levende Woord | Gemeente in Almere",
  description:
    "Apostolisch-profetische gemeente in Almere. Elke zondag om 10:00 uur ben je welkom aan de Transistorstraat 18.",
  // Concept only: keep it out of search results so it never competes with the live site.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nl">
      <body>{children}</body>
    </html>
  );
}
