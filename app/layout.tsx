import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "ELVORA | Designed for the Journey", description: "Elevated essentials for every drive and journey." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
