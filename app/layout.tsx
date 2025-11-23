import type { Metadata } from "next";
import "./globals.css";

const title = "EuroJackpot Profi Tipp";
const description =
  "Intelligente Zahlenauswahl für den EuroJackpot mit Statistik, Strategien und auswählbaren Tendenzen.";

export const metadata: Metadata = {
  title,
  description
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
