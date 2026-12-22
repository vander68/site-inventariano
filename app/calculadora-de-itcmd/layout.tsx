import type { Metadata } from "next";

const url = "https://inventariano.com.br/calculadora-de-itcmd";
const title = "Calculadora de ITCMD: imposto de herança e doação";
const description =
  "Faça uma estimativa do ITCMD (imposto sobre herança e doação) conforme a alíquota do seu estado. Ferramenta gratuita do Inventariano.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", locale: "pt_BR", url, siteName: "Inventariano", title: `${title} | Inventariano`, description },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
