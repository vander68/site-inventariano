import type { Metadata } from "next";
import InventarioNoBrasil from "./InventarioNoBrasil";

export const metadata: Metadata = {
  title: "Inventário no Brasil: números da via extrajudicial, prazos e como funciona",
  description:
    "Quantos inventários extrajudiciais são feitos no Brasil (CNB/CF): 261.602 escrituras em 2025, recorde. Inventário em cartório x judicial, Resolução CNJ 571/2024, prazos e custos.",
  alternates: { canonical: "https://inventariano.com.br/observatorio/inventario-no-brasil" },
  openGraph: {
    type: "article",
    locale: "pt_BR",
    url: "https://inventariano.com.br/observatorio/inventario-no-brasil",
    siteName: "Inventariano",
    title: "Inventário no Brasil: a ascensão da via extrajudicial",
    description: "261.602 escrituras de inventário em 2025 (recorde). Inventário em cartório x judicial, prazos e custos.",
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Inventário no Brasil: números da via extrajudicial, prazos e como funciona",
    inLanguage: "pt-BR",
    about: ["Inventário", "Inventário extrajudicial", "Partilha", "Sucessões", "Lei 11.441/2007"],
    author: { "@type": "Organization", name: "Motta Alves Sociedade de Advogados" },
    publisher: { "@type": "Organization", name: "Inventariano", url: "https://inventariano.com.br" },
    isBasedOn: "https://www.notariado.org.br",
    mainEntityOfPage: "https://inventariano.com.br/observatorio/inventario-no-brasil",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "Posso fazer o inventário em cartório?", acceptedAnswer: { "@type": "Answer", text: "Sim, se todos os herdeiros forem maiores e capazes e estiverem de acordo com a partilha, com a presença de um advogado. Desde a Resolução CNJ 571/2024, é possível mesmo com herdeiro menor ou incapaz (com aval do Ministério Público) ou com testamento (com autorização do juízo)." } },
      { "@type": "Question", name: "Qual é o prazo para abrir o inventário?", acceptedAnswer: { "@type": "Answer", text: "Em regra, 60 dias a contar do falecimento (art. 611 do CPC). O atraso pode gerar multa sobre o ITCMD, conforme a legislação de cada estado." } },
      { "@type": "Question", name: "Inventário extrajudicial é mais barato que o judicial?", acceptedAnswer: { "@type": "Answer", text: "Em geral, sim: é mais rápido e tem custo menor que o processo judicial." } },
      { "@type": "Question", name: "Preciso pagar o ITCMD antes de fazer o inventário?", acceptedAnswer: { "@type": "Answer", text: "Em 2026, o CNJ dispensou o recolhimento prévio do ITCMD como condição para lavrar a escritura, mas o imposto continua devido segundo as regras de cada estado." } },
    ],
  },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <InventarioNoBrasil />
    </>
  );
}
