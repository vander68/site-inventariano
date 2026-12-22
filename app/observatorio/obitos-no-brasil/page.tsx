import type { Metadata } from "next";
import ObitosNoBrasil from "./ObitosNoBrasil";

export const metadata: Metadata = {
  title: "Óbitos no Brasil: dados oficiais e o que significam para o inventário",
  description:
    "Quantas pessoas falecem por ano no Brasil, em que idade e em quais estados — dados do IBGE — e o que fazer para abrir o inventário no prazo (art. 611 do CPC) e pagar o ITCMD.",
  alternates: { canonical: "https://inventariano.com.br/observatorio/obitos-no-brasil" },
  openGraph: {
    type: "article",
    locale: "pt_BR",
    url: "https://inventariano.com.br/observatorio/obitos-no-brasil",
    siteName: "Inventariano",
    title: "Óbitos no Brasil: dados oficiais e o que significam para o inventário",
    description:
      "Óbitos por ano, idade e estado (IBGE) e o passo a passo jurídico do inventário: prazo, ITCMD e via extrajudicial.",
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Óbitos no Brasil: dados oficiais e o que significam para o inventário",
    inLanguage: "pt-BR",
    about: ["Óbitos no Brasil", "Inventário", "Sucessões", "ITCMD"],
    author: { "@type": "Organization", name: "Motta Alves Sociedade de Advogados" },
    publisher: {
      "@type": "Organization",
      name: "Inventariano",
      url: "https://inventariano.com.br",
    },
    isBasedOn: "https://www.ibge.gov.br",
    mainEntityOfPage: "https://inventariano.com.br/observatorio/obitos-no-brasil",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Qual é o prazo para abrir o inventário?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Pelo art. 611 do CPC, o inventário deve ser instaurado em até 2 meses a contar do falecimento e concluído em até 12 meses. Muitos estados também cobram multa sobre o ITCMD quando o processo é aberto fora do prazo da lei estadual.",
        },
      },
      {
        "@type": "Question",
        name: "O inventário pode ser feito em cartório?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Sim. O inventário extrajudicial, em cartório, é possível quando todos os herdeiros são maiores, capazes e estão de acordo. Havendo herdeiro incapaz ou conflito, o inventário corre pela via judicial.",
        },
      },
      {
        "@type": "Question",
        name: "Quanto se paga de imposto na herança?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Incide o ITCMD, imposto estadual sobre a transmissão por herança, com alíquota que varia conforme o estado, em geral entre 2% e 8% sobre o valor dos bens.",
        },
      },
      {
        "@type": "Question",
        name: "O que acontece se a família não fizer o inventário?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Os bens ficam bloqueados: não é possível vender, transferir ou regularizar imóveis da herança, e pode haver multa sobre o ITCMD pelo atraso.",
        },
      },
    ],
  },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ObitosNoBrasil />
    </>
  );
}
