import { useRouter, type Href } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import IconeCalendario from "./assets/svg/calendario.svg";
import IconeConfiguracoes from "./assets/svg/configuracoes.svg";
import IconeEstatisticas from "./assets/svg/estatisticas.svg";
import IconeInicio from "./assets/svg/inicio.svg";
import IconeTurmas from "./assets/svg/turmas.svg";
import { cores, escala } from "./tema";

export type IdAba = "estatisticas" | "turmas" | "inicio" | "calendario" | "configuracoes";

// lembrar q quando criar uma tela nova, é só botar a rota dela aqui.
const ABAS: { id: IdAba; Icone: typeof IconeInicio; tamanho: number; rota?: Href }[] = [
  { id: "estatisticas", Icone: IconeEstatisticas, tamanho: 21 },
  { id: "turmas", Icone: IconeTurmas, tamanho: 35, rota: "/planejamento" },
  { id: "inicio", Icone: IconeInicio, tamanho: 23, rota: "/" },
  { id: "calendario", Icone: IconeCalendario, tamanho: 21 },
  { id: "configuracoes", Icone: IconeConfiguracoes, tamanho: 31, rota: "/configuracoes" },
];

/**
 * Menu de baixo. Usado em todas as telas principais: passe a aba ativa em `ativa`. */
export default function BarraInferior({ ativa }: { ativa?: IdAba }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        estilos.barraInferior,
        {
          paddingBottom: Math.max(insets.bottom - escala(8), escala(8)),
          paddingLeft: insets.left,
          paddingRight: insets.right,
        },
      ]}
    >
      {ABAS.map(({ id, Icone, tamanho, rota }) => (
        <Pressable
          key={id}
          style={[estilos.botaoAba, id === ativa && estilos.botaoAbaAtivo]}
          onPress={() => {
            if (!rota || id === ativa) return;
            router.replace(rota);
          }}
        >
          <Icone width={escala(tamanho)} height={escala(tamanho)} />
        </Pressable>
      ))}
    </View>
  );
}

const estilos = StyleSheet.create({
  barraInferior: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingTop: escala(10),
    backgroundColor: "#fff",
    borderTopLeftRadius: escala(30),
    borderTopRightRadius: escala(30),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -escala(2) },
    shadowOpacity: 0.18,
    shadowRadius: escala(6),
    elevation: 12,
  },
  botaoAba: {
    width: escala(34),
    height: escala(34),
    borderRadius: escala(17),
    alignItems: "center",
    justifyContent: "center",
  },
  botaoAbaAtivo: { backgroundColor: cores.navAtivo },
});
