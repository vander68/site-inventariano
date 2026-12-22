import type { Metadata } from "next";
import DivorciosNoBrasil from "./DivorciosNoBrasil";

export const metadata: Metadata = {
  title: "Divórcios no Brasil: dados, regime de bens, meação e partilha",
  description:
    "Quantos divórcios acontecem por ano no Brasil (IBGE), em que regime de bens, e a diferença entre meação e herança. Com calculadoras de meação e partilha.",
  alternates: { canonical: "https://inventariano.com.br/observatorio/divorcios-no-brasil" },
  openGraph: {
    type: "article",
    locale: "pt_BR",
    url: "https://inventariano.com.br/observatorio/divorcios-no-brasil",
    siteName: "Inventariano",
    title: "Divórcios no Brasil: regime de bens, meação e partilha",
    description: "Série de divórcios (IBGE), regime de bens e a diferença entre meação e herança.",
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Divórcios no Brasil: dados, regime de bens, meação e partilha",
    inLanguage: "pt-BR",
    about: ["Divórcio", "Regime de bens", "Meação", "Partilha de bens"],
    author: { "@type": "Organization", name: "Motta Alves Sociedade de Advogados" },
    publisher: { "@type": "Organization", name: "Inventariano", url: "https://inventariano.com.br" },
    isBasedOn: "https://www.ibge.gov.br",
    mainEntityOfPage: "https://inventariano.com.br/observatorio/divorcios-no-brasil",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "Qual a diferença entre meação e herança?", acceptedAnswer: { "@type": "Answer", text: "A meação é a metade do patrimônio comum que já pertence ao cônjuge pelo regime de bens e não é herança. A herança é a parte do falecido, dividida entre os herdeiros." } },
      { "@type": "Question", name: "O que é comunhão parcial de bens?", acceptedAnswer: { "@type": "Answer", text: "É o regime em que, em regra, os bens adquiridos onerosamente durante o casamento são comuns ao casal, observadas as exceções legais (arts. 1.658 a 1.660 do Código Civil). É o regime mais comum no Brasil." } },
      { "@type": "Question", name: "O divórcio pode ser feito em cartório?", acceptedAnswer: { "@type": "Answer", text: "Sim, o divórcio extrajudicial é possível desde a Lei 11.441/2007 quando é consensual e não há filhos menores ou incapazes. Havendo conflito ou filhos menores, segue pela via judicial." } },
      { "@type": "Question", name: "Como os bens são divididos no divórcio?", acceptedAnswer: { "@type": "Answer", text: "Primeiro separa-se a meação conforme o regime de bens; o que é comum é dividido entre os cônjuges." } },
    ],
  },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <DivorciosNoBrasil />
    </>
  );
}
