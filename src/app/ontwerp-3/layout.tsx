import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./design3.css";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"], variable: "--font-dm" });

export const metadata: Metadata = {
  title: "Ontwerp 3 | De Bron van het Levende Woord",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${dmSans.variable} d3 min-h-screen`} style={{ fontFamily: "var(--font-dm)" }}>
      {children}
    </div>
  );
}
