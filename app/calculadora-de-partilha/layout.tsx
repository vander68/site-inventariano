import type { Metadata } from "next";

const url = "https://inventariano.com.br/calculadora-de-partilha";
const title = "Calculadora de Partilha de bens";
const description =
  "Simule a distribuição do patrimônio entre os herdeiros e o cônjuge no inventário. Ferramenta gratuita do Inventariano.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", locale: "pt_BR", url, siteName: "Inventariano", title: `${title} | Inventariano`, description },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
