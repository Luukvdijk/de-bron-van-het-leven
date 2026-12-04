import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";

const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-dm" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-brico" });

export const metadata: Metadata = {
  title: "Ontwerp 2 | De Bron van het Levende Woord",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${dmSans.variable} ${bricolage.variable} min-h-screen bg-white text-[#18181b]`} style={{ fontFamily: "var(--font-dm)" }}>
      {children}
    </div>
  );
}
