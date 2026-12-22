import type { Metadata } from "next";

const url = "https://inventariano.com.br/prazo-inventario";
const title = "Prazo de Inventário: 60 dias e multa";
const description =
  "Calcule o prazo para abrir o inventário (60 dias do falecimento) e entenda o risco de multa sobre o ITCMD pelo atraso. Ferramenta gratuita.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", locale: "pt_BR", url, siteName: "Inventariano", title: `${title} | Inventariano`, description },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
