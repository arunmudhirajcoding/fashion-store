import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Toaster } from "@/components/ui/toaster";
import { INTRO_GATE_SCRIPT } from "@/lib/intro";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
  title: {
    default: "Vasavi Shopping Mall | Saree Style Stories",
    template: "%s | Vasavi Shopping Mall",
  },
  description:
    "Explore saree styling inspiration from Vasavi Shopping Mall in Godavarikhani, Telangana. Visual concepts are editorial and do not represent verified products or availability.",
  openGraph: {
    type: "website",
    siteName: "Vasavi Shopping Mall",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#542236",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`bg-paper ${inter.variable} ${cormorant.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Root layout never re-renders on the client, so this inline script only runs from the server HTML. */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_GATE_SCRIPT }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
