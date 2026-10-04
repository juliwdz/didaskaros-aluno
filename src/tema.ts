import { Dimensions } from "react-native";

const LARGURA_PROTOTIPO = 301;

// largura do cell
const { width, height } = Dimensions.get("window");
const ladoMenor = Math.min(width, height);
const larguraUtil = Math.min(ladoMenor, 430); // treco pra tablet não ficarem enormes

export const escala = (tamanho: number) => (larguraUtil / LARGURA_PROTOTIPO) * tamanho;

export const cores = {
  fundo: "#e6e6e6",
  cartao: "#f3f3f3",
  cartaoBorda: "#d2d2d2",
  texto: "#1c1c1c",
  apagado: "#6b6b6b",
  linha: "#bdbdbd",
  azul: "#2a4fc0",
  azulBarra: "#4c6ef5",
  azulFundo: "#c5cdf0",
  navAtivo: "#c9d0ea",
  vermelho: "#a3111b",
  ciano: "#27a6e0",
};
