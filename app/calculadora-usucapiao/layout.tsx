import type { Metadata } from "next";

const url = "https://inventariano.com.br/calculadora-usucapiao";
const title = "Calculadora de Usucapião: prazo restante";
const description =
  "Veja se você já cumpriu o prazo de posse da sua modalidade de usucapião (de 2 a 15 anos) e quanto ainda falta. Simulação gratuita e educativa.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", locale: "pt_BR", url, siteName: "Inventariano", title: `${title} | Inventariano`, description },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
