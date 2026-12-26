import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const title = "Raad AlShaikh Hasan | AI and data";
const description =
  "Computer Science and Data Science student at UW-Madison. AI engineering at PwC Middle East, and projects including SmartTransit and PL Watch Party.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.itsraad.com"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    type: "profile",
    images: [{ url: "/raad.png", width: 1011, height: 1024, alt: "Raad AlShaikh Hasan" }],
  },
  twitter: { card: "summary" },
};

// Runs before paint so the page never flashes the wrong theme.
const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}
document.documentElement.setAttribute("data-theme",t||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"))})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${archivo.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
