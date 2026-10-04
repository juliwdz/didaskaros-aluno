import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import Svg, { Path } from "react-native-svg";
import { cores, escala } from "../tema";

/* ---------- Tipos e dados ---------- */

type Tipo = "falta" | "atraso";

const TIPOS: { id: Tipo; rotulo: string }[] = [
  { id: "falta", rotulo: "Falta" },
  { id: "atraso", rotulo: "Atraso" },
];

const MOTIVOS = [
  "Atestado Médico",
  "Problema com veículo",
  "Problema com transporte público",
  "Condições climáticas",
  "Erro no Horário",
  "Reunião",
  "Compromisso Profissional",
  "Compromisso Acadêmico",
  "Outro",
];

const VERDE_CONFIRMAR = "#9bd69d";

/* ---------- Setinha do campo "Selecionar" ---------- */

function Seta({ aberta }: { aberta: boolean }) {
  return (
    <Svg
      width={escala(10)}
      height={escala(10)}
      viewBox="0 0 12 12"
      style={{ transform: [{ rotate: aberta ? "0deg" : "180deg" }] }}
    >
      <Path
        d="M1.5 8 L6 3.5 L10.5 8"
        stroke="#555"
        strokeWidth={1.4}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/* ---------- Tela ---------- */

export default function Imprevisto() {
  const router = useRouter();
  const { tipo: tipoRecebido } = useLocalSearchParams<{ tipo?: string }>();
  const { height } = useWindowDimensions();

  const [tipo, setTipo] = useState<Tipo>(tipoRecebido === "atraso" ? "atraso" : "falta");
  const [listaAberta, setListaAberta] = useState(false); // troque para true para abrir já aberta
  const [motivo, setMotivo] = useState<string | null>(null);
  const [justificativa, setJustificativa] = useState("");

  function escolherMotivo(item: string) {
    setMotivo(item);
    setListaAberta(false);
  }

  function confirmar() {
    if (!motivo) {
      Alert.alert("Selecione um motivo", "Escolha o motivo do imprevisto antes de confirmar.");
      return;
    }
    if (motivo === "Outro" && justificativa.trim() === "") {
      Alert.alert("Justifique o imprevisto", 'Como você escolheu "Outro", descreva o que aconteceu.');
      return;
    }
    // TODO: enviar para a API quando o back-end estiver pronto
    Alert.alert(
      "Registro confirmado",
      `${tipo === "falta" ? "Falta" : "Atraso"} registrado com sucesso.`,
      [{ text: "OK", onPress: () => router.back() }]
    );
  }

  return (
    <View style={estilos.fundo}>
      {/* Tocar fora do cartão fecha a tela */}
      <Pressable style={StyleSheet.absoluteFill} onPress={() => router.back()} />

      <KeyboardAvoidingView
        style={estilos.centro}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        pointerEvents="box-none"
      >
        <View style={[estilos.cartao, { maxHeight: height * 0.9 }]}>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={estilos.cartaoConteudo}
          >
            {/* Título */}
            <View style={estilos.tituloLinha}>
              <View style={estilos.tituloBarra} />
              <Text style={estilos.titulo}>Registrar imprevisto</Text>
            </View>

            {/* Falta / Atraso */}
            <View style={estilos.alternador}>
              {TIPOS.map((opcao) => {
                const ativa = opcao.id === tipo;
                return (
                  <Pressable
                    key={opcao.id}
                    onPress={() => setTipo(opcao.id)}
                    style={[estilos.opcaoTipo, ativa && estilos.opcaoTipoAtiva]}
                  >
                    <Text style={[estilos.opcaoTipoTexto, ativa && estilos.opcaoTipoTextoAtivo]}>
                      {opcao.rotulo}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {/* Motivo (lista suspensa) */}
            <Pressable style={estilos.selecionar} onPress={() => setListaAberta(!listaAberta)}>
              <Seta aberta={listaAberta} />
              <Text style={[estilos.selecionarTexto, motivo && estilos.selecionarTextoEscolhido]}>
                {motivo ?? "Selecionar"}
              </Text>
            </Pressable>

            {listaAberta && (
              <View style={estilos.lista}>
                {MOTIVOS.map((item, indice) => (
                  <Pressable
                    key={item}
                    onPress={() => escolherMotivo(item)}
                    style={[
                      estilos.item,
                      indice === MOTIVOS.length - 1 && estilos.itemUltimo,
                      item === motivo && estilos.itemEscolhido,
                    ]}
                  >
                    <Text style={estilos.itemTexto}>{item}</Text>
                  </Pressable>
                ))}
              </View>
            )}

            {/* Justificativa */}
            <Text style={estilos.rotulo}>Especifique/justifique seu imprevisto</Text>
            <TextInput
              style={estilos.campo}
              placeholder="Digite aqui"
              placeholderTextColor="#8a8a8a"
              value={justificativa}
              onChangeText={setJustificativa}
              returnKeyType="done"
            />

            {/* Confirmar */}
            <Pressable style={estilos.confirmar} onPress={confirmar}>
              <Text style={estilos.confirmarTexto}>Confirmar Registro</Text>
            </Pressable>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

/* ---------- Estilos ---------- */

const sombraSuave = {
  shadowColor: "#000",
  shadowOffset: { width: 0, height: escala(1) },
  shadowOpacity: 0.22,
  shadowRadius: escala(1.5),
  elevation: 2,
} as const;

const estilos = StyleSheet.create({
  /* Fundo claro por cima da tela inicial */
  fundo: { flex: 1, backgroundColor: "rgba(232, 232, 232, 0.72)" },
  centro: { flex: 1, justifyContent: "center", alignItems: "center" },

  cartao: {
    width: "70%",
    maxWidth: escala(240),
    backgroundColor: "#f5f5f5",
    borderRadius: escala(14),
    overflow: "hidden",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#d6d6d6",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: escala(3) },
    shadowOpacity: 0.3,
    shadowRadius: escala(6),
    elevation: 10,
  },
  cartaoConteudo: {
    paddingHorizontal: escala(27),
    paddingTop: escala(17),
    paddingBottom: escala(18),
  },

  /* Título */
  tituloLinha: { flexDirection: "row", alignItems: "center", gap: escala(5), marginLeft: -escala(6) },
  tituloBarra: { width: escala(3), height: escala(15), backgroundColor: cores.azul },
  titulo: { fontSize: escala(10.5), fontWeight: "700", color: "#111" },

  /* Falta / Atraso */
  alternador: { flexDirection: "row", gap: escala(10), marginTop: escala(22) },
  opcaoTipo: {
    flex: 1,
    height: escala(17),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: escala(1.5),
    backgroundColor: "#d2d2d2",
    ...sombraSuave,
  },
  opcaoTipoAtiva: { backgroundColor: cores.azul },
  opcaoTipoTexto: { fontSize: escala(8.5), color: "#333" },
  opcaoTipoTextoAtivo: { color: "#fff" },

  /* Lista suspensa */
  selecionar: {
    marginTop: escala(18),
    height: escala(17),
    flexDirection: "row",
    alignItems: "center",
    gap: escala(5),
    paddingHorizontal: escala(9),
    borderRadius: escala(9),
    backgroundColor: "#ececec",
    borderWidth: 0.75,
    borderColor: "#b9b9b9",
  },
  selecionarTexto: { fontSize: escala(7.5), color: "#7a7a7a" },
  selecionarTextoEscolhido: { color: "#222" },

  lista: {
    marginTop: escala(2),
    borderWidth: 0.75,
    borderColor: "#8f8f8f",
    borderRadius: escala(3),
    backgroundColor: "#ececec",
    overflow: "hidden",
  },
  item: {
    height: escala(18.5),
    justifyContent: "center",
    paddingHorizontal: escala(11),
    borderBottomWidth: 0.75,
    borderBottomColor: "#8f8f8f",
  },
  itemUltimo: { borderBottomWidth: 0 },
  itemEscolhido: { backgroundColor: cores.navAtivo },
  itemTexto: { fontSize: escala(7.5), color: "#2a2a2a" },

  /* Justificativa */
  rotulo: { marginTop: escala(16), fontSize: escala(6.5), color: "#444" },
  campo: {
    marginTop: escala(5),
    height: escala(17),
    paddingVertical: 0,
    paddingHorizontal: escala(8),
    borderRadius: escala(9),
    backgroundColor: "#e6e6e6",
    borderWidth: 0.75,
    borderColor: "#b9b9b9",
    fontSize: escala(6.5),
    color: "#222",
  },

  /* Confirmar */
  confirmar: {
    marginTop: escala(10),
    height: escala(17),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: escala(3),
    backgroundColor: VERDE_CONFIRMAR,
    ...sombraSuave,
  },
  confirmarTexto: { fontSize: escala(7), color: "#1f3a22" },
});
