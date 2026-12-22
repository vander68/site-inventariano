import type { Metadata } from "next";
import ArrecadacaoItcmd from "./ArrecadacaoItcmd";

export const metadata: Metadata = {
  title: "ITCMD no Brasil: arrecadação, alíquotas e como funciona o imposto da herança",
  description:
    "Quanto o Brasil arrecada de ITCMD (CONFAZ), as alíquotas por estado (2% a 8%) e como o imposto sobre heranças e doações afeta o inventário. Inclui calculadora de ITCMD.",
  alternates: { canonical: "https://inventariano.com.br/observatorio/arrecadacao-itcmd" },
  openGraph: {
    type: "article",
    locale: "pt_BR",
    url: "https://inventariano.com.br/observatorio/arrecadacao-itcmd",
    siteName: "Inventariano",
    title: "ITCMD no Brasil: arrecadação, alíquotas e como funciona",
    description: "Arrecadação de ITCMD (CONFAZ), alíquotas por estado e o papel do imposto no inventário.",
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "ITCMD no Brasil: arrecadação, alíquotas e como funciona o imposto da herança",
    inLanguage: "pt-BR",
    about: ["ITCMD", "Imposto sobre herança", "Doação", "Inventário"],
    author: { "@type": "Organization", name: "Motta Alves Sociedade de Advogados" },
    publisher: { "@type": "Organization", name: "Inventariano", url: "https://inventariano.com.br" },
    isBasedOn: "https://www.confaz.fazenda.gov.br",
    mainEntityOfPage: "https://inventariano.com.br/observatorio/arrecadacao-itcmd",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "O que é o ITCMD?", acceptedAnswer: { "@type": "Answer", text: "É o imposto estadual que incide sobre a transmissão de bens por herança (causa mortis) e por doação, e faz parte dos custos para concluir um inventário." } },
      { "@type": "Question", name: "Qual é a alíquota do ITCMD?", acceptedAnswer: { "@type": "Answer", text: "Varia conforme o estado, dentro do teto de 8% fixado pelo Senado; na prática, em geral entre 2% e 8%." } },
      { "@type": "Question", name: "Quem paga o ITCMD?", acceptedAnswer: { "@type": "Answer", text: "O imposto recai sobre a transmissão da herança e, na prática, é suportado pelos herdeiros (ou pelo donatário, no caso de doação). O recolhimento é condição para encerrar o inventário." } },
      { "@type": "Question", name: "Existe isenção de ITCMD?", acceptedAnswer: { "@type": "Answer", text: "Sim, mas as regras variam de estado para estado, como faixas de valor para imóvel residencial. É preciso verificar a legislação do estado competente." } },
    ],
  },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArrecadacaoItcmd />
    </>
  );
}
