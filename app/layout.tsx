import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OST OS",
  description: "Cloud Operating System for Clerra Motors",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
