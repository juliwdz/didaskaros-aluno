import { createContext, useContext, useMemo, useState, type ReactNode } from "react";



export const IDIOMAS = [
  "Português (BR)",
  "Português (PT)",
  "Inglês",
  "Francês",
  "Mandarim",
  "Espanhol",
  "Árabe",
];

export interface PreferenciasNotificacao {
  permitir: boolean; // chave geral
  atrasos: boolean; // somente avisos sobre atrasos
  faltas: boolean; // somente avisos sobre faltas
}

interface ValorPreferencias {
  idioma: string;
  definirIdioma: (idioma: string) => void;
  notificacoes: PreferenciasNotificacao;
  definirNotificacoes: (novas: PreferenciasNotificacao) => void;
}

const Contexto = createContext<ValorPreferencias | null>(null);

export function ProvedorPreferencias({ children }: { children: ReactNode }) {
  const [idioma, definirIdioma] = useState("Português (BR)");
  const [notificacoes, definirNotificacoes] = useState<PreferenciasNotificacao>({
    permitir: false,
    atrasos: false,
    faltas: false,
  });

  const valor = useMemo(
    () => ({ idioma, definirIdioma, notificacoes, definirNotificacoes }),
    [idioma, notificacoes]
  );

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function usePreferencias() {
  const valor = useContext(Contexto);
  if (!valor) {
    throw new Error("usePreferencias precisa estar dentro de <ProvedorPreferencias> (veja o _layout.tsx).");
  }
  return valor;
}
