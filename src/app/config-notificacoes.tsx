import { useEffect, useRef } from "react";
import { Animated, Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import BarraInferior from "../BarraInferior";
import CabecalhoVoltar from "../CabecalhoVoltar";
import { usePreferencias } from "../preferencias";
import { cores, escala } from "../tema";

/* ---------- treco que fica verde qaundo ligado ---------- */

const LARGURA = escala(32);
const ALTURA = escala(13);
const BOLINHA = escala(9);
const FOLGA = (ALTURA - 2 - BOLINHA) / 2;

function Interruptor({
  ligado,
  desabilitado = false,
  aoAlternar,
}: {
  ligado: boolean;
  desabilitado?: boolean;
  aoAlternar: () => void;
}) {
  const progresso = useRef(new Animated.Value(ligado ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(progresso, {
      toValue: ligado ? 1 : 0,
      duration: 160,
      useNativeDriver: false, // cor e posição n rodam no modo nativo
    }).start();
  }, [ligado, progresso]);

  const esquerda = progresso.interpolate({
    inputRange: [0, 1],
    outputRange: [FOLGA, LARGURA - 2 - BOLINHA - FOLGA],
  });
  const corFundo = progresso.interpolate({
    inputRange: [0, 1],
    outputRange: ["#e6e6e6", "#7fd36e"],
  });
  const corBorda = progresso.interpolate({
    inputRange: [0, 1],
    outputRange: ["#d2d2d2", "#5cb84d"],
  });
  const corBolinha = progresso.interpolate({
    inputRange: [0, 1],
    outputRange: ["#c4c4c4", "#6f6f6f"],
  });

  return (
    <Pressable
      onPress={aoAlternar}
      disabled={desabilitado}
      hitSlop={8}
      accessibilityRole="switch"
      accessibilityState={{ checked: ligado, disabled: desabilitado }}
    >
      <Animated.View style={[estilos.trilho, { backgroundColor: corFundo, borderColor: corBorda }]}>
        <Animated.View style={[estilos.bolinha, { left: esquerda, backgroundColor: corBolinha }]} />
      </Animated.View>
    </Pressable>
  );
}

function LinhaInterruptor({
  rotulo,
  ligado,
  desabilitado = false,
  ultima = false,
  aoAlternar,
}: {
  rotulo: string;
  ligado: boolean;
  desabilitado?: boolean;
  ultima?: boolean;
  aoAlternar: () => void;
}) {
  return (
    <View
      style={[
        estilos.linha,
        desabilitado && estilos.linhaDesabilitada,
        !ultima && estilos.linhaDivisor,
      ]}
    >
      <Text style={[estilos.linhaTexto, desabilitado && estilos.linhaTextoDesabilitado]}>
        {rotulo}
      </Text>
      <Interruptor ligado={ligado} desabilitado={desabilitado} aoAlternar={aoAlternar} />
    </View>
  );
}

/* ---------- Tela ---------- */

export default function ConfigNotificacoes() {
  const insets = useSafeAreaInsets();
  const { notificacoes, definirNotificacoes } = usePreferencias();

  // treco geral: ligar liga tudo, desligar desliga tudo e bloqueia as de baixo
  function alternarPermitir() {
    const novo = !notificacoes.permitir;
    definirNotificacoes({ permitir: novo, atrasos: novo, faltas: novo });
  }

  return (
    <View style={estilos.tela}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

      <CabecalhoVoltar titulo="Notificações" />

      <ScrollView
        style={estilos.rolagem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: escala(10),
          paddingBottom: escala(24),
          paddingLeft: insets.left,
          paddingRight: insets.right,
        }}
      >
        <View style={estilos.conteudo}>
          <LinhaInterruptor
            rotulo="Permitir notificações"
            ligado={notificacoes.permitir}
            aoAlternar={alternarPermitir}
          />
          <LinhaInterruptor
            rotulo="Somente avisos sobre atrasos"
            ligado={notificacoes.atrasos}
            desabilitado={!notificacoes.permitir}
            aoAlternar={() =>
              definirNotificacoes({ ...notificacoes, atrasos: !notificacoes.atrasos })
            }
          />
          <LinhaInterruptor
            rotulo="Somente avisos sobre faltas"
            ligado={notificacoes.faltas}
            desabilitado={!notificacoes.permitir}
            ultima
            aoAlternar={() =>
              definirNotificacoes({ ...notificacoes, faltas: !notificacoes.faltas })
            }
          />
        </View>
      </ScrollView>

      <BarraInferior />
    </View>
  );
}

/* ---------- Estilos ---------- */

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  rolagem: { flex: 1 },
  conteudo: { width: "100%", maxWidth: escala(430), alignSelf: "center" },

  linha: {
    minHeight: escala(30),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: escala(10),
    paddingVertical: escala(6),
    backgroundColor: "#efefef",
  },
  linhaDesabilitada: { backgroundColor: "#e6e6e6" },
  linhaDivisor: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: "#dadada" },
  linhaTexto: { flex: 1, fontSize: escala(8), color: "#1c1c1c" },
  linhaTextoDesabilitado: { color: "#a8a8a8" },

  trilho: {
    width: LARGURA,
    height: ALTURA,
    borderRadius: ALTURA / 2,
    borderWidth: 1,
  },
  bolinha: {
    position: "absolute",
    top: FOLGA,
    width: BOLINHA,
    height: BOLINHA,
    borderRadius: BOLINHA / 2,
  },
});
