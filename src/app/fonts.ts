import "./sx.css";
import { Fraunces, Inter_Tight, JetBrains_Mono } from "next/font/google";

/* Free (OFL) faces for the editorial theme. Japanese falls back to system Mincho / Gothic. */
export const serif = Fraunces({ subsets: ["latin"], weight: ["300", "400"], variable: "--fd-font-serif", display: "swap" });
export const sans = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--fd-font-sans", display: "swap" });
export const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--fd-font-mono", display: "swap" });

export const fontVars = `${serif.variable} ${sans.variable} ${mono.variable}`;

/** Class list for every page root. */
export const ROOT_CLASS = `fd-root fd-sx ${fontVars}`;
