import type { Metadata } from "next";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-sans/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import { TelemetryProvider } from "@/context/TelemetryContext";

export const metadata: Metadata = {
  title: "Satya's Portfolio",
  description:
    "Personal portfolio of Satya Darma Padmakumara, Double Degree student in Computer Science and Statistics at BINUS University. Quantitative analytics, credit risk modeling, deep learning, and fault-tolerant systems.",
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem('rhine-dossier-theme');
    document.documentElement.dataset.theme = (saved === 'dark') ? 'dark' : 'light';
  } catch (e) {
    document.documentElement.dataset.theme = 'light';
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen antialiased">
        <TelemetryProvider>{children}</TelemetryProvider>
      </body>
    </html>
  );
}
