import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { connection } from "next/server";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  adjustFontFallback: true,
});

const description =
  "Adicione o Anti Corno às conexões do seu Discord. O bot entra no seu perfil para você não ser corno.";

export const metadata: Metadata = {
  metadataBase: new URL("https://anticorno.com"),
  title: {
    default: "Anti Corno",
    template: "%s | Anti Corno",
  },
  description,
  applicationName: "Anti Corno",
  authors: [{ name: "Anti Corno", url: "https://anticorno.com" }],
  creator: "Anti Corno",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://anticorno.com",
    siteName: "Anti Corno",
    title: "Anti Corno",
    description,
    images: [
      {
        url: "/emblema.png",
        width: 512,
        height: 512,
        alt: "Emblema do Anti Corno",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Anti Corno",
    description,
    images: ["/emblema.png"],
  },
  robots: { index: true, follow: true },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  referrer: "strict-origin-when-cross-origin",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#000000" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  colorScheme: "dark",
};

export default async function RootLayout({
  children,
}: LayoutProps<"/">) {
  await connection();

  return (
    <html lang="pt-BR" className={archivo.className}>
      <body>{children}</body>
    </html>
  );
}
