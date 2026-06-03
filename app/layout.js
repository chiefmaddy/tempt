import { Oswald, Poppins, Dancing_Script } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
  display: "swap",
  weight: ["700"],
});

export const metadata = {
  title: "Tempt — Handcrafted Desserts & Gelatos",
  description:
    "Indulge in handcrafted brocolates, gelatos, cakesicles, sundaes and smoothics at Tempt.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${oswald.variable} ${poppins.variable} ${dancingScript.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
