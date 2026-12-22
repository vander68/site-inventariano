import type { Metadata } from "next";

const url = "https://inventariano.com.br/vender-imovel-herdado";
const title = "Vender Imóvel Herdado vs. Espólio";
const description =
  "Compare vender o imóvel herdado agora ou aguardar a partilha, considerando imposto de ganho de capital, ITCMD e custos. Simulação gratuita.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", locale: "pt_BR", url, siteName: "Inventariano", title: `${title} | Inventariano`, description },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
