import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fenêtres Aluminium - Avant/Après Transformation",
  description: "Découvrez les avantages des fenêtres en aluminium modernes : économies d'énergie, isolation acoustique, protection contre la poussière",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased">{children}</body>
    </html>
  );
}
