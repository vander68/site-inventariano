import type { Metadata } from "next";

const url = "https://inventariano.com.br/calculadora-lance-leilao";
const title = "Calculadora de Lance Mínimo em Leilão";
const description =
  "Calcule o desconto real da 2ª praça de um leilão de imóvel somando comissão do leiloeiro, ITBI e custos. Descubra o lance que vale a pena.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", locale: "pt_BR", url, siteName: "Inventariano", title: `${title} | Inventariano`, description },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
