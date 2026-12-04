import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-dm" });

export const metadata: Metadata = {
  title: "Ontwerp 1 | De Bron van het Levende Woord",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${dmSans.variable} d1 min-h-screen bg-white text-[#202020]`} style={{ fontFamily: "var(--font-dm)" }}>
      {children}
    </div>
  );
}
