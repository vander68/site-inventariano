import type { Metadata } from "next";

const url = "https://inventariano.com.br/divisao-imovel-heranca";
const title = "Divisão de Imóvel entre Herdeiros";
const description =
  "Entenda como um imóvel é dividido entre os herdeiros na herança e simule os quinhões de cada um. Ferramenta gratuita do Inventariano.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", locale: "pt_BR", url, siteName: "Inventariano", title: `${title} | Inventariano`, description },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
