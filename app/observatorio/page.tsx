import type { Metadata } from "next";
import Observatorio from "./Observatorio";

export const metadata: Metadata = {
  title: "Observatório Nacional de Inventários e Regularização Imobiliária",
  description:
    "Dados oficiais do IBGE e do CONFAZ sobre óbitos, sucessões, divórcios, partilha de bens, ITCMD e doações de imóveis no Brasil. Painéis atualizados, com fonte citada em cada número.",
  alternates: {
    canonical: "https://inventariano.com.br/observatorio",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://inventariano.com.br/observatorio",
    siteName: "Inventariano",
    title: "Observatório Nacional de Inventários e Regularização Imobiliária",
    description:
      "Dados oficiais do IBGE e do CONFAZ sobre óbitos, sucessões, divórcios, partilha, ITCMD e doações no Brasil.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dataset",
  name: "Observatório Nacional de Inventários e Regularização Imobiliária",
  description:
    "Séries oficiais sobre óbitos, divórcios, regime de bens, arrecadação de ITCMD e doações de imóveis no Brasil, reunidas pelo Inventariano.",
  creator: {
    "@type": "Organization",
    name: "Inventariano — Motta Alves Sociedade de Advogados",
    url: "https://inventariano.com.br",
  },
  isBasedOn: [
    { "@type": "Dataset", name: "IBGE — Estatísticas do Registro Civil", url: "https://www.ibge.gov.br" },
    { "@type": "Dataset", name: "CONFAZ — Boletim de Arrecadação dos Tributos Estaduais", url: "https://www.confaz.fazenda.gov.br" },
  ],
  spatialCoverage: "Brasil",
  license: "https://creativecommons.org/licenses/by/4.0/",
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Observatorio />
    </>
  );
}
