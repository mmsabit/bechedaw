import type { Metadata } from "next";
import {
  Fira_Code,
  Plus_Jakarta_Sans,
  Radio_Canada_Big,
} from "next/font/google";
import "./globals.css";
import { ToastContainer } from "react-toastify";

const radioCanada = Radio_Canada_Big({
  variable: "--font-radio-canada",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bechedaw.com — Community Buy & Sell Marketplace",
  description:
    "Discover quality pre-owned products at affordable prices. Buy smarter, sell easier, and connect with trusted people in your community.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${radioCanada.variable} ${plusJakartaSans.variable} ${firaCode.variable} scroll-smooth`}
    >
      <body className="bg-light-background text-light-on-background font-body antialiased selection:bg-light-primary-container selection:text-light-on-primary-container">
        {children}
        <ToastContainer />
      </body>

    </html>
  );
}
