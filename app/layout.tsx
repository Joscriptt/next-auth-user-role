import "./globals.css";
import type { Metadata } from "next";
// import { Cormorant_Upright } from "next/font/google";
import { Comfortaa } from "next/font/google";
import { SessionProvider } from "next-auth/react";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/providers/Theme_Provider";
import ModalProvider from "@/components/modals/providers";
// import { ThemeProvider } from "next-themes";

// import ModalProvider from "@/components/modals/providers";
// import { TailwindIndicator } from "@/components/tailwind-indicator";

const dosis = Comfortaa({ weight: "400", subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className={dosis.className}>
        <SessionProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <ModalProvider>{children}</ModalProvider>
          </ThemeProvider>
          <Toaster />
        </SessionProvider>
      </body>
    </html>
  );
}
