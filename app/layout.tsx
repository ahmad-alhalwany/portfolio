import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ClientBoot } from "@/components/root/ClientBoot";
import { RootJsonLd } from "@/components/seo/RootJsonLd";
import { rootMetadata } from "@/lib/seo";
import { getCachedLocalizedContent } from "@/lib/cached-content";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-sans",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  ...rootMetadata,
  icons: {
    icon: [{ url: "/code-mark.svg", type: "image/svg+xml" }],
    shortcut: [{ url: "/code-mark.svg", type: "image/svg+xml" }],
    apple: [{ url: "/code-mark.svg", type: "image/svg+xml" }],
  },
  alternates: {
    ...(rootMetadata.alternates as { canonical?: string } | undefined),
    types: {
      "application/rss+xml": [{ url: "/feed.xml", title: "Ahmad Alhalwany — Blog RSS" }],
    },
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  other: {
    "apple-mobile-web-app-capable": "yes",
  },
};

const themeInitScript = `(function(){try{var k="ahmad-portfolio-theme",s=localStorage.getItem(k),r=document.documentElement;if(s==="light"){r.classList.remove("dark");}else{r.classList.add("dark");}}catch(e){document.documentElement.classList.add("dark");}})();`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialContent = await getCachedLocalizedContent("en");

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans">
        <RootJsonLd />
        <ClientBoot initialContent={initialContent}>{children}</ClientBoot>
      </body>
    </html>
  );
}
