import { useState } from "react";
import { Alert, Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";
import BarraInferior from "../BarraInferior";
import { cores, escala } from "../tema";

/* ---------- Tipos e dados ---------- */

interface Item {
  id: string;
  titulo: string;
  subtitulo?: string;
}

interface Secao {
  titulo: string;
  itens: Item[];
}

const SECOES: Secao[] = [
  {
    titulo: "Minha conta",
    itens: [
      { id: "informacoes", titulo: "Informações Pessoais" },
      { id: "seguranca", titulo: "Segurança" },
    ],
  },
  {
    titulo: "Definições",
    itens: [
      { id: "privacidade", titulo: "Configurações de Privacidade" },
      { id: "notificacoes", titulo: "Configurações de Notificações" },
      { id: "idioma", titulo: "Idioma", subtitulo: "Português (BR)" },
    ],
  },
  {
    titulo: "Suporte",
    itens: [
      { id: "ajuda", titulo: "Central de Ajuda" },
      { id: "politicas", titulo: "Políticas da Didaskaros" },
      { id: "sobre", titulo: "Sobre Nós" },
    ],
  },
];

/* ---------- Setinha ---------- */

function SetaDireita() {
  return (
    <Svg width={escala(5)} height={escala(9)} viewBox="0 0 6 10">
      <Path
        d="M1 1 L5 5 L1 9"
        stroke="#8a8a8a"
        strokeWidth={1}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/* ---------- Tela ---------- */

export default function Configuracoes() {
  const insets = useSafeAreaInsets();
  const [sairComMouse, setSairComMouse] = useState(false); // "passar o mouse" 

  function abrirItem(id: string) {
    // TODO: abrir a subtela de cada item 
  }

  function sair() {
    Alert.alert("Sair da conta", "Tem certeza de que deseja sair?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Sair",
        style: "destructive",
        onPress: () => {
          // volta pra login
        },
      },
    ]);
  }

  return (
    <View style={estilos.tela}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

      <ScrollView
        style={estilos.rolagem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + escala(12),
          paddingBottom: escala(24),
          paddingLeft: insets.left,
          paddingRight: insets.right,
        }}
      >
        <View style={estilos.conteudo}>
          {SECOES.map((secao, posicao) => (
            <View key={secao.titulo} style={posicao > 0 && estilos.secaoEspaco}>
              <Text style={estilos.secaoTitulo}>{secao.titulo}</Text>

              {secao.itens.map((item, indice) => (
                <Pressable
                  key={item.id}
                  onPress={() => abrirItem(item.id)}
                  style={({ pressed }) => [
                    estilos.linha,
                    !!item.subtitulo && estilos.linhaComSubtitulo,
                    indice < secao.itens.length - 1 && estilos.linhaDivisor,
                    pressed && estilos.linhaPressionada,
                  ]}
                >
                  <View>
                    <Text style={estilos.linhaTitulo}>{item.titulo}</Text>
                    {!!item.subtitulo && <Text style={estilos.linhaSubtitulo}>{item.subtitulo}</Text>}
                  </View>
                  <SetaDireita />
                </Pressable>
              ))}
            </View>
          ))}

          {/* Sair fica vermelho*/}
          <Pressable
            onPress={sair}
            onHoverIn={() => setSairComMouse(true)}
            onHoverOut={() => setSairComMouse(false)}
            style={({ pressed }) => [
              estilos.sair,
              (pressed || sairComMouse) && estilos.sairVermelho,
            ]}
          >
            {({ pressed }) => (
              <Text
                style={[
                  estilos.sairTexto,
                  (pressed || sairComMouse) && estilos.sairTextoVermelho,
                ]}
              >
                Sair
              </Text>
            )}
          </Pressable>
        </View>
      </ScrollView>

      <BarraInferior ativa="configuracoes" />
    </View>
  );
}

/* ---------- Estilos ---------- */

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  rolagem: { flex: 1 },
  conteudo: { width: "100%", maxWidth: escala(430), alignSelf: "center" },

  secaoEspaco: { marginTop: escala(24) },
  secaoTitulo: {
    marginLeft: escala(8),
    marginBottom: escala(6),
    fontSize: escala(6.5),
    color: "#4a4a4a",
  },

  linha: {
    minHeight: escala(28),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: escala(8),
    paddingVertical: escala(6),
    backgroundColor: "#efefef",
  },
  linhaComSubtitulo: { paddingVertical: escala(10) },
  linhaDivisor: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: "#d8d8d8" },
  linhaPressionada: { backgroundColor: "#e2e2e2" },
  linhaTitulo: { fontSize: escala(8.7), color: "#1c1c1c" },
  linhaSubtitulo: { marginTop: escala(1), fontSize: escala(7.2), color: "#9a9a9a" },

  sair: {
    marginTop: escala(28),
    marginHorizontal: escala(10),
    height: escala(25),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: escala(5),
    borderWidth: 1,
    borderColor: "#9a9a9a",
    backgroundColor: "#ececec",
  },
  sairVermelho: { backgroundColor: "#e0161f", borderColor: "#e0161f" },
  sairTexto: { fontSize: escala(8.7), color: "#1c1c1c" },
  sairTextoVermelho: { color: "#fff", fontWeight: "600" },
});
