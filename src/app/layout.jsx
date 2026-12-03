import { DM_Sans, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Rotary Club of Karachi Quaid | RID 3271",
    template: "%s | Rotary Club of Karachi Quaid",
  },
  description:
    "Rotary Club of Karachi Quaid (RID 3271) — Rotary fellowship and community service in Karachi.",
  icons: {
    icon: "/images/rotary-favicon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${dmSans.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
