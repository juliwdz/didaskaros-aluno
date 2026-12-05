import { Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import BarraInferior from "../BarraInferior";
import CabecalhoVoltar from "../CabecalhoVoltar";
import { IDIOMAS, usePreferencias } from "../preferencias";
import { cores, escala } from "../tema";

export default function Idioma() {
  const insets = useSafeAreaInsets();
  const { idioma, definirIdioma } = usePreferencias();

  return (
    <View style={estilos.tela}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

      <CabecalhoVoltar titulo="Escolher Idioma" />

      <ScrollView
        style={estilos.rolagem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: escala(26),
          paddingBottom: escala(24),
          paddingLeft: insets.left,
          paddingRight: insets.right,
        }}
      >
        <View style={estilos.conteudo}>
          {IDIOMAS.map((item, indice) => {
            const escolhido = item === idioma;
            return (
              <Pressable
                key={item}
                
                onPress={() => definirIdioma(item)}
                accessibilityRole="radio"
                accessibilityState={{ selected: escolhido }}
                style={({ pressed }) => [
                  estilos.linha,
                  escolhido && estilos.linhaEscolhida,
                  indice < IDIOMAS.length - 1 && estilos.linhaDivisor,
                  pressed && !escolhido && estilos.linhaPressionada,
                ]}
              >
                <Text style={estilos.linhaTexto}>{item}</Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <BarraInferior />
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  rolagem: { flex: 1 },
  conteudo: { width: "100%", maxWidth: escala(430), alignSelf: "center" },

  linha: {
    minHeight: escala(29),
    justifyContent: "center",
    paddingHorizontal: escala(10),
    paddingVertical: escala(6),
    backgroundColor: "#efefef",
  },
  linhaEscolhida: { backgroundColor: "#e0e0e0" },
  linhaPressionada: { backgroundColor: "#e6e6e6" },
  linhaDivisor: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: "#dadada" },
  linhaTexto: { fontSize: escala(8), color: "#1c1c1c" },
});
