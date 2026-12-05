import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { escala } from "./tema";


export default function CabecalhoVoltar({
  titulo,
  transparente = false,
  aoVoltar,
}: {
  titulo?: string;
  transparente?: boolean;
  aoVoltar?: () => void;
}) {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  function voltar() {
    if (aoVoltar) {
      aoVoltar();
    } else if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  }

  return (
    <View
      style={[
        estilos.cabecalho,
        !transparente && estilos.cabecalhoComFundo,
        {
          paddingTop: insets.top + escala(8),
          paddingLeft: insets.left + escala(12),
          paddingRight: insets.right + escala(12),
        },
      ]}
    >
      <Pressable onPress={voltar} hitSlop={12} accessibilityLabel="Voltar">
        <Ionicons name="chevron-back" size={escala(15)} color="#111" />
      </Pressable>
      {!!titulo && <Text style={estilos.titulo}>{titulo}</Text>}
    </View>
  );
}

const estilos = StyleSheet.create({
  cabecalho: {
    flexDirection: "row",
    alignItems: "center",
    gap: escala(3),
    paddingBottom: escala(12),
  },
  cabecalhoComFundo: { backgroundColor: "#f6f6f6" },
  titulo: { fontSize: escala(15.5), fontWeight: "700", color: "#111" },
});
