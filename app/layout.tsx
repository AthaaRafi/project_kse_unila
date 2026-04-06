import type { Metadata } from "next";

import "@/app/globals.css";
import { AppStateProvider } from "@/providers/app-state-provider";

export const metadata: Metadata = {
  title: "Quiet Room + Bymax",
  description: "Mobile-first MVP for identity, preferences, QR access, and session history.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <AppStateProvider>{children}</AppStateProvider>
      </body>
    </html>
  );
}
