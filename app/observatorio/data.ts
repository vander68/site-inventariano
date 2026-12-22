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
