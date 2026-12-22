// Dados do Observatório. Fontes oficiais (IBGE e CONFAZ), consulta em 21/12/2026.
// Atualizar aqui não exige mexer no layout.
// Pares [ano, valor]. Regime: [rótulo, valor, cor].

export type Serie = [number, number][];

// IBGE — Registro Civil, SIDRA tabela 2654, variável 343 (óbitos ocorridos no ano).
export const obitos: Serie = [
  [2003, 990204], [2004, 1009563], [2005, 993647], [2006, 1020211],
  [2007, 1032638], [2008, 1056390], [2009, 1079228], [2010, 1112227],
  [2011, 1142491], [2012, 1151345], [2013, 1176963], [2014, 1190033],
  [2015, 1226594], [2016, 1268646], [2017, 1273103], [2018, 1279260],
  [2019, 1313568], [2020, 1510086], [2021, 1781370], [2022, 1501233],
  [2023, 1425920], [2024, 1490857], [2025, 1498757],
];

// IBGE — óbitos por faixa etária, 2025 (agregado em bandas amplas).
export const idade: [string, number][] = [
  ["0-14", 37505], ["15-29", 56843], ["30-44", 103774],
  ["45-59", 211859], ["60-74", 433005], ["75+", 654128],
];

// IBGE — óbitos por UF, 2025 (27 UFs, ordem decrescente). Soma = 1.498.176.
export const estadosFull: [string, number][] = [
  ["São Paulo", 355911], ["Minas Gerais", 159782], ["Rio de Janeiro", 151938],
  ["Bahia", 101646], ["Rio Grande do Sul", 97980], ["Paraná", 87604],
  ["Pernambuco", 69031], ["Ceará", 60933], ["Santa Catarina", 51572],
  ["Goiás", 46031], ["Pará", 39676], ["Maranhão", 31429],
  ["Paraíba", 29923], ["Espírito Santo", 29105], ["Rio Grande do Norte", 22315],
  ["Mato Grosso", 22238], ["Alagoas", 22143], ["Piauí", 21177],
  ["Mato Grosso do Sul", 19912], ["Amazonas", 18778], ["Distrito Federal", 14975],
  ["Sergipe", 13698], ["Rondônia", 10577], ["Tocantins", 9367],
  ["Acre", 4099], ["Amapá", 3326], ["Roraima", 3010],
];

// 10 maiores, para o resumo da página principal.
export const estados: [string, number][] = estadosFull.slice(0, 10);

// Escrituras de inventário extrajudicial no Brasil (CNB/CF). 2007 e 2025 são valores
// exatos; 2020 e 2024 são arredondados pela própria fonte ("165 mil" / "247 mil"),
// marcados com "≈". O eixo não é contínuo: são anos pontuais com dado publicado.
export const inventarios: Array<[string, number, string?]> = [
  ["2007", 38467],
  ["2020", 165000, "≈"],
  ["2024", 247000, "≈"],
  ["2025", 261602],
];

// Mapa por estado: óbitos 2025 (IBGE 2654/343), população residente estimada 2026
// (IBGE 6579/9324) e posição no cartograma (grid geofacet br_states_grid1).
export type UF = { code: string; nome: string; row: number; col: number; obitos: number; pop: number };
export const ufMapa: UF[] = [
  { code: "SP", nome: "São Paulo", row: 6, col: 3, obitos: 355911, pop: 46179008 },
  { code: "MG", nome: "Minas Gerais", row: 5, col: 4, obitos: 159782, pop: 21460311 },
  { code: "RJ", nome: "Rio de Janeiro", row: 6, col: 4, obitos: 151938, pop: 17225410 },
  { code: "BA", nome: "Bahia", row: 4, col: 4, obitos: 101646, pop: 14889472 },
  { code: "RS", nome: "Rio Grande do Sul", row: 8, col: 3, obitos: 97980, pop: 11233317 },
  { code: "PR", nome: "Paraná", row: 7, col: 3, obitos: 87604, pop: 11952456 },
  { code: "PE", nome: "Pernambuco", row: 4, col: 5, obitos: 69031, pop: 9583176 },
  { code: "CE", nome: "Ceará", row: 2, col: 5, obitos: 60933, pop: 9302211 },
  { code: "SC", nome: "Santa Catarina", row: 7, col: 4, obitos: 51572, pop: 8312759 },
  { code: "GO", nome: "Goiás", row: 4, col: 3, obitos: 46031, pop: 7495033 },
  { code: "PA", nome: "Pará", row: 2, col: 3, obitos: 39676, pop: 8756324 },
  { code: "MA", nome: "Maranhão", row: 2, col: 4, obitos: 31429, pop: 7024557 },
  { code: "PB", nome: "Paraíba", row: 3, col: 5, obitos: 29923, pop: 4182828 },
  { code: "ES", nome: "Espírito Santo", row: 6, col: 5, obitos: 29105, pop: 4150692 },
  { code: "RN", nome: "Rio Grande do Norte", row: 3, col: 6, obitos: 22315, pop: 3463737 },
  { code: "MT", nome: "Mato Grosso", row: 4, col: 2, obitos: 22238, pop: 3950330 },
  { code: "AL", nome: "Alagoas", row: 4, col: 6, obitos: 22143, pop: 3221128 },
  { code: "PI", nome: "Piauí", row: 3, col: 4, obitos: 21177, pop: 3392617 },
  { code: "MS", nome: "Mato Grosso do Sul", row: 5, col: 2, obitos: 19912, pop: 2946317 },
  { code: "AM", nome: "Amazonas", row: 2, col: 2, obitos: 18778, pop: 4360926 },
  { code: "DF", nome: "Distrito Federal", row: 5, col: 3, obitos: 14975, pop: 3009996 },
  { code: "SE", nome: "Sergipe", row: 5, col: 5, obitos: 13698, pop: 2307255 },
  { code: "RO", nome: "Rondônia", row: 3, col: 2, obitos: 10577, pop: 1757338 },
  { code: "TO", nome: "Tocantins", row: 3, col: 3, obitos: 9367, pop: 1595994 },
  { code: "AC", nome: "Acre", row: 3, col: 1, obitos: 4099, pop: 887794 },
  { code: "AP", nome: "Amapá", row: 1, col: 3, obitos: 3326, pop: 809953 },
  { code: "RR", nome: "Roraima", row: 1, col: 2, obitos: 3010, pop: 761012 },
];

// CONFAZ — Boletim de Arrecadação (ITCD, Brasil). Dados oficiais até 2022.
export const itcmd: Serie = [
  [2015, 6547424983], [2016, 7428382948], [2017, 7297622976], [2018, 7410585666],
  [2019, 8700951578], [2020, 8702049479], [2021, 12502616171], [2022, 13133581217],
];

// CNB/CF (CENSEC/CEP) — escrituras de doação de imóveis por ano. 2022 em conferência.
export const doacoes: Serie = [
  [2020, 116225], [2021, 137444], [2022, 141779],
  [2023, 160860], [2024, 174493], [2025, 185861],
];

// IBGE — divórcios concedidos em 1ª instância ou por escritura, SIDRA 1695/393.
export const divorcios: Serie = [
  [2009, 174747], [2010, 239070], [2011, 347583], [2012, 341600],
  [2013, 324921], [2014, 341181], [2015, 328960], [2016, 344526],
  [2017, 373216], [2018, 385246], [2019, 383286], [2020, 331185],
  [2021, 386813], [2022, 420039], [2023, 440827], [2024, 428301],
  [2025, 411372],
];

// IBGE — divórcios por regime de bens, 2025.
export const regime: [string, number, string][] = [
  ["Comunhão parcial", 371771, "#C9A84C"],
  ["Separação", 19742, "#0E0E0E"],
  ["Comunhão universal", 18027, "#9a7b2e"],
  ["Sem declaração", 1832, "#cbc0a8"],
];
