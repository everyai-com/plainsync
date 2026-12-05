import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Lora } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const lora = Lora({ variable: "--font-reading", subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return {
    metadataBase: new URL(`${protocol}://${host}`),
    title: "PlainSync — Markdown for people and agents",
    description: "Use PlainSync online, download it for Mac or Windows, or self-host the MIT-licensed Markdown workspace.",
    applicationName: "PlainSync",
    manifest: "/manifest.webmanifest",
    icons: {
      icon: "/icon-192.png",
      apple: "/icon-192.png",
    },
    openGraph: {
      title: "PlainSync — Markdown for people and agents",
      description: "Use it online, download the desktop app, or self-host it. Your documents stay plain Markdown.",
      type: "website",
      images: [{ url: "/og.png", width: 1731, height: 909, alt: "PlainSync — Markdown that stays yours" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "PlainSync — Markdown for people and agents",
      description: "Use it online, download the desktop app, or self-host it. Your documents stay plain Markdown.",
      images: ["/og.png"],
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f5f0" },
    { media: "(prefers-color-scheme: dark)", color: "#171815" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} ${lora.variable}`}>
        {children}
        {/* Posthorse analytics, hosted build only: set NEXT_PUBLIC_POSTHORSE_KEY=phi_4d87ba20912f8eb152ec9033f6342ee8
            at build time. Self-hosted copies leave it unset and send nothing. No accounts, so no identify; the SDK masks all text and inputs. */}
        {process.env.NEXT_PUBLIC_POSTHORSE_KEY ? (
          <script
            src="https://posthorse.everyai-com.workers.dev/sdk/posthorse.min.js"
            data-host="https://posthorse.everyai-com.workers.dev"
            data-key={process.env.NEXT_PUBLIC_POSTHORSE_KEY}
            data-record=""
            defer
          />
        ) : null}
      </body>
    </html>
  );
}
