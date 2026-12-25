import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "./components/store-provider";
export const metadata: Metadata = { title: "ELVORA | Designed for the Journey", description: "Elevated essentials for every drive and journey." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><StoreProvider>{children}</StoreProvider></body></html>; }
