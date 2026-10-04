import { useRouter } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Circulo from "./assets/svg/circulo.svg";
import Logo from "./assets/svg/logo.svg";
import Onda from "./assets/svg/onda.svg";
import IconePerfil from "./assets/svg/perfil.svg";
import IconeSino from "./assets/svg/sino.svg";
import { escala } from "./tema";

// ALTURA_ONDA: tamanho com que o SVG da onda é desenhado.
// ALTURA_CABECALHO: parte visível (só a faixa azul). Se a onda ficar cortada
// embaixo, aumente ALTURA_CABECALHO; se sobrar cinza, diminua.
const ALTURA_ONDA = escala(240);
const ALTURA_CABECALHO = escala(102);

/** Cabeçalho azul com a onda, o logo, o perfil e o sino. Usado em várias telas. */
export default function Cabecalho() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={estilos.cabecalho}>
      <Onda width="100%" height={ALTURA_ONDA} preserveAspectRatio="none" style={estilos.onda} />
      <Logo
        width={escala(110)}
        height={escala(27)}
        style={[estilos.logo, { left: escala(8) + insets.left }]}
      />
      <View style={[estilos.acoesCabecalho, { right: escala(22) + insets.right }]}>
        <Pressable style={estilos.perfilBotao}>
          <Circulo width={escala(23)} height={escala(23)} style={estilos.perfilFundo} />
          <IconePerfil width={escala(15)} height={escala(50)} />
        </Pressable>
        <Pressable hitSlop={8} onPress={() => router.push("/notificacoes")}>
          <IconeSino width={escala(15)} height={escala(13)} />
        </Pressable>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  cabecalho: {
    width: "100%",
    height: ALTURA_CABECALHO,
    overflow: "hidden",
  },
  onda: { position: "absolute", top: 0, left: 0 },
  logo: { position: "absolute", left: escala(8), top: escala(55) },
  acoesCabecalho: {
    position: "absolute",
    right: escala(22),
    top: escala(65),
    flexDirection: "row",
    alignItems: "center",
    gap: escala(10),
  },
  perfilBotao: {
    width: escala(23),
    height: escala(23),
    alignItems: "center",
    justifyContent: "center",
  },
  perfilFundo: { position: "absolute", top: 0, left: 0 },
});
