import { useRouter, type Href } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";
import BarraInferior from "../BarraInferior";
import CabecalhoVoltar from "../CabecalhoVoltar";
import { usePreferencias } from "../preferencias";
import { cores, escala } from "../tema";

/* ---------- Tipos ---------- */

interface Item {
  id: string;
  titulo: string;
  rota?: Href;
}

interface Secao {
  titulo: string;
  itens: Item[];
}

/* ---------- setinha de cada linha ---------- */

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
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { idioma } = usePreferencias();
  const [sairComMouse, setSairComMouse] = useState(false); // passar o mouse

  const secoes: Secao[] = [
    {
      titulo: "Minha conta",
      itens: [
        { id: "informacoes", titulo: "Informações Pessoais", rota: "/informacoes" },
        { id: "seguranca", titulo: "Segurança", rota: "/seguranca" },
      ],
    },
    {
      titulo: "Definições",
      itens: [
        { id: "notificacoes", titulo: "Notificações", rota: "/config-notificacoes" },
        { id: "idioma", titulo: "Idioma", rota: "/idioma" },
      ],
    },
    {
      titulo: "Suporte",
      itens: [
        { id: "ajuda", titulo: "Central de Ajuda", rota: "/ajuda" },
        { id: "politicas", titulo: "Políticas da Didaskaros" }, // TODO: criar a tela
        { id: "sobre", titulo: "Sobre Nós" }, // TODO: criar a tela
      ],
    },
  ];

  function sair() {
    Alert.alert("Sair da conta", "Tem certeza de que deseja sair?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Sair",
        style: "destructive",
        onPress: () => {
          // TODO: limpar a sessão e voltar para a tela de login
        },
      },
    ]);
  }

  return (
    <View style={estilos.tela}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

      <CabecalhoVoltar titulo="Configurações" aoVoltar={() => router.replace("/")} />

      <ScrollView
        style={estilos.rolagem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: escala(14),
          paddingBottom: escala(24),
          paddingLeft: insets.left,
          paddingRight: insets.right,
        }}
      >
        <View style={estilos.conteudo}>
          {secoes.map((secao, posicao) => (
            <View key={secao.titulo} style={posicao > 0 && estilos.secaoEspaco}>
              <Text style={estilos.secaoTitulo}>{secao.titulo}</Text>

              {secao.itens.map((item, indice) => {
                const subtitulo = item.id === "idioma" ? idioma : undefined;
                return (
                  <Pressable
                    key={item.id}
                    onPress={() => item.rota && router.push(item.rota)}
                    style={({ pressed }) => [
                      estilos.linha,
                      !!subtitulo && estilos.linhaComSubtitulo,
                      indice < secao.itens.length - 1 && estilos.linhaDivisor,
                      pressed && estilos.linhaPressionada,
                    ]}
                  >
                    <View>
                      <Text style={estilos.linhaTitulo}>{item.titulo}</Text>
                      {!!subtitulo && <Text style={estilos.linhaSubtitulo}>{subtitulo}</Text>}
                    </View>
                    <SetaDireita />
                  </Pressable>
                );
              })}
            </View>
          ))}

          {/* Sair: fica bem vermelho ao tocar (ou ao passar o mouse) */}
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
