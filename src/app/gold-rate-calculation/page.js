import { getPageSeoMetadata } from "@/lib/seo-metadata";
import { Manrope, Playfair_Display } from "next/font/google";
import CalculatorPage from "./CalculatorPage";
import "../home.css";

const bodyFont = Manrope({ subsets: ["latin"], variable: "--font-aryan-body", display: "swap" });
const displayFont = Playfair_Display({ subsets: ["latin"], variable: "--font-aryan-display", display: "swap" });

const defaultMetadata = {
  title: "Gold Calculator | Aryan Gold Buyers",
  description: "Estimate gold value in grams or pavan by purity using Aryan Gold Buyers’ published rates.",
};

export async function generateMetadata() {
  return getPageSeoMetadata("/gold-rate-calculation", defaultMetadata);
}

export default function Page() {
  return <div className={`${bodyFont.variable} ${displayFont.variable}`}><CalculatorPage /></div>;
}

