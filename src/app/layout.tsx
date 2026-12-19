import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BUSINESS 360° | Nova AI Automation",
  description: "One Business. One Dashboard. Complete Control.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
