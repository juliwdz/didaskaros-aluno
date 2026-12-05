import { ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import BarraInferior from "../BarraInferior";
import CartaoNotificacao from "../CartaoNotificacao";
import { NOTIFICACOES } from "../dadosAluno";
import { cores, escala } from "../tema";

export default function Notificacoes() {
  const insets = useSafeAreaInsets();

  return (
    <View style={estilos.tela}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

      <ScrollView
        style={estilos.rolagem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top,
          paddingBottom: escala(24),
          paddingLeft: insets.left,
          paddingRight: insets.right,
        }}
      >
        <View style={estilos.conteudo}>
          {NOTIFICACOES.length === 0 ? (
            <Text style={estilos.vazio}>Você não tem notificações.</Text>
          ) : (
            NOTIFICACOES.map((notificacao) => (
              <View key={notificacao.id} style={estilos.espaco}>
                <CartaoNotificacao
                  notificacao={notificacao}
                  aoTocar={() => {
                    
                  }}
                />
              </View>
            ))
          )}
        </View>
      </ScrollView>

      {/* nhnhuma aba fica marcada: o sino não é uma aba do menu */}
      <BarraInferior />
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  rolagem: { flex: 1 },
  conteudo: { width: "100%", maxWidth: escala(430), alignSelf: "center" },
  espaco: { marginBottom: escala(6) },
  vazio: { marginTop: escala(40), textAlign: "center", fontSize: escala(9), color: "#777" },
});
