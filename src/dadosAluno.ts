import type { ImageSourcePropType } from "react-native";

/* back-end troca pelos dados reais (API) */

export const ALUNO = {
  nome: "Maria Silva",
  turma: "3º Desenvolvimento de Sistemas",
  email: "maria.silva11@etec.cps.sp.gov.br",
  instituicao: "Etec Uirapuru",
  rm: "738",
  codigoEscola: "230",
  materias: [
    "Física",
    "Estudos Avançados de Ciência da Natureza",
    "Português",
    "Inglês",
    "Espanhol",
    "Matemática",
    "Geografia",
    "Filosofia",
    "Biologia",
    "Sociologia",
  ],
  gradesDisponiveis: true,
  horasSemanais: 36,
  foto: undefined as ImageSourcePropType | undefined, 
};

export interface Dispositivo {
  id: string;
  nome: string;
  atual?: boolean; 
}

export const DISPOSITIVOS: Dispositivo[] = [
  { id: "1", nome: "Este celular (iPhone, iOS)", atual: true },
  { id: "2", nome: "Samsung S23FE, Android" },
  { id: "3", nome: "Samsung A34, Android" },
];

export interface Autor {
  nome: string;
  cargo: string; // Diretora, Coordenador
  foto?: ImageSourcePropType; 
}

export interface Notificacao {
  id: string;
  data: string;
  titulo: string;
  autor: Autor;
  texto: string;
}

// mais recente fica em primeiro
export const NOTIFICACOES: Notificacao[] = [
  {
    id: "1",
    data: "06/08/2026",
    titulo: "Dia letivo cancelado",
    autor: { nome: "Sueli Ribeiro", cargo: "Diretora" },
    texto:
      "Referente a falta de água no ambiente escolar devido as obras da prefeitura, as aulas estão suspensas nos dias 07/08/2026 e 08/08/2026",
  },
  {
    id: "2",
    data: "06/08/2026",
    titulo: "Adiantamento de aula do 3º DS",
    autor: { nome: "Wilson Guerreta", cargo: "Coordenador" },
    texto:
      "Devido a falta de professor na penúltima aula do 3º Desenvolvimento de Sistemas, Márcio Donizetti deve adiantar a aula de física que deveria na última aula.",
  },
];
