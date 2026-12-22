import type { Metadata } from "next";

const url = "https://inventariano.com.br/custos-de-inventario";
const title = "Custos de Inventário: ITCMD, cartório e honorários";
const description =
  "Tenha uma visão inicial dos principais custos de um inventário: ITCMD, custas de cartório e honorários advocatícios. Simulador gratuito.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", locale: "pt_BR", url, siteName: "Inventariano", title: `${title} | Inventariano`, description },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
