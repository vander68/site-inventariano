import type { Metadata } from "next";

const url = "https://inventariano.com.br/calculadora-de-meacao";
const title = "Calculadora de Meação por regime de bens";
const description =
  "Entenda quanto cabe ao meeiro (cônjuge ou companheiro) conforme o regime de bens: comunhão parcial, universal ou separação. Simulação gratuita.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", locale: "pt_BR", url, siteName: "Inventariano", title: `${title} | Inventariano`, description },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
