import { Fraunces, Public_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: "variable",
  axes: ["opsz", "SOFT"],
});

const publicSans = Public_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata = {
  title: "Advogada Especialista em Franquias | Luciana Cruz Corain - São Paulo",
  description: "Advocacia especializada em franquias e direito empresarial. Contratos COF, consultoria jurídica para franqueadores e franqueados em São Paulo.",
  keywords: "franquias, direito franquias, contrato franquias, advogado franquias são paulo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body
        className={`${fraunces.variable} ${publicSans.variable} ${plexMono.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
