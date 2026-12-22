import type { Metadata } from "next";
import DoacoesDeImoveis from "./DoacoesDeImoveis";

export const metadata: Metadata = {
  title: "Doações de imóveis no Brasil: dados, ITCMD e adiantamento de herança",
  description:
    "Quantas doações de imóveis são feitas por ano no Brasil (CNB/CF) e as regras de doar em vida: adiantamento da legítima (art. 544 do CC), colação, reserva de usufruto e ITCMD.",
  alternates: { canonical: "https://inventariano.com.br/observatorio/doacoes-de-imoveis" },
  openGraph: {
    type: "article",
    locale: "pt_BR",
    url: "https://inventariano.com.br/observatorio/doacoes-de-imoveis",
    siteName: "Inventariano",
    title: "Doações de imóveis no Brasil: dados e regras de doar em vida",
    description: "Série de doações de imóveis (CNB/CF) e o que a lei diz sobre antecipar a herança.",
  },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Doações de imóveis no Brasil: dados, ITCMD e adiantamento de herança",
    inLanguage: "pt-BR",
    about: ["Doação de imóveis", "Planejamento sucessório", "ITCMD", "Legítima"],
    author: { "@type": "Organization", name: "Motta Alves Sociedade de Advogados" },
    publisher: { "@type": "Organization", name: "Inventariano", url: "https://inventariano.com.br" },
    mainEntityOfPage: "https://inventariano.com.br/observatorio/doacoes-de-imoveis",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "Por que doar um imóvel em vida?", acceptedAnswer: { "@type": "Answer", text: "Para organizar a sucessão, reduzir conflitos e muitas vezes simplificar o futuro inventário, respeitando as regras da herança." } },
      { "@type": "Question", name: "A doação paga imposto?", acceptedAnswer: { "@type": "Answer", text: "Sim. A doação gera ITCMD, o mesmo imposto estadual da herança, com alíquota que varia por estado." } },
      { "@type": "Question", name: "Doar para um filho é adiantar a herança?", acceptedAnswer: { "@type": "Answer", text: "Sim. Pelo art. 544 do Código Civil, a doação de pais para filhos é adiantamento da herança e, em regra, deve ser levada à colação no inventário." } },
      { "@type": "Question", name: "Posso doar e continuar morando no imóvel?", acceptedAnswer: { "@type": "Answer", text: "Sim. É comum doar com reserva de usufruto: a propriedade passa ao donatário, mas o doador mantém o direito de usar o imóvel ou receber seus frutos enquanto viver." } },
    ],
  },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <DoacoesDeImoveis />
    </>
  );
}
