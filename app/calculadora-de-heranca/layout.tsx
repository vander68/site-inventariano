import type { Metadata } from "next";

const url = "https://inventariano.com.br/calculadora-de-heranca";
const title = "Calculadora de Herança: divisão entre herdeiros";
const description =
  "Estime como a herança se divide entre cônjuge, filhos e demais herdeiros conforme o Código Civil. Ferramenta gratuita do Inventariano.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", locale: "pt_BR", url, siteName: "Inventariano", title: `${title} | Inventariano`, description },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
