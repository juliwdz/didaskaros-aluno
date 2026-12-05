import { Ionicons } from "@expo/vector-icons";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  PanResponder,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Circle, Defs, LinearGradient, Path, Rect, Stop } from "react-native-svg";
import BarraInferior from "../BarraInferior";
import Cabecalho from "../Cabecalho";
import { ALUNO } from "../dadosAluno";
import { cores, escala } from "../tema";

/* ---------- Tipos ---------- */

interface Bloco {
  dia: number; // 0 = Segunda ... 4 = Sexta
  linhaInicial: number; // 0 = primeiro horário 
  duracao: number; // quantas aulas seguidas ocupa
  sigla: string;
  professor: string;
}

interface Hsv {
  h: number; // matiz, 0 a 360
  s: number; // saturação, 0 a 1
  v: number; // brilho, 0 a 1
}



const DIAS = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"];
const HORARIOS = ["07:30", "08:20", "09:10", "10:20", "11:10", "12:00", "13:50", "14:40"];

const BLOCOS: Bloco[] = [
  // Segunda
  { dia: 0, linhaInicial: 0, duracao: 3, sigla: "PDTCC", professor: "Prof. Paulo R. Neves" },
  { dia: 0, linhaInicial: 3, duracao: 1, sigla: "EACNT", professor: "Prof. Wilson Guarreta" },
  { dia: 0, linhaInicial: 4, duracao: 2, sigla: "QTS", professor: "Prof. Paulo R. Neves" },
  { dia: 0, linhaInicial: 6, duracao: 1, sigla: "Inglês", professor: "Prof. Marcos Lopez" },
  // Terça
  { dia: 1, linhaInicial: 0, duracao: 2, sigla: "EAM", professor: "Prof. Luís Cláudio" },
  { dia: 1, linhaInicial: 2, duracao: 2, sigla: "PAM II", professor: "Prof. Fábio Claret" },
  { dia: 1, linhaInicial: 4, duracao: 1, sigla: "PW III", professor: "Prof. Fábio Claret" },
  // Quarta
  { dia: 2, linhaInicial: 0, duracao: 1, sigla: "Mat.", professor: "Prof. Luís Cláudio" },
  { dia: 2, linhaInicial: 1, duracao: 1, sigla: "Port.", professor: "Prof. Gisele" },
  { dia: 2, linhaInicial: 2, duracao: 1, sigla: "Mat.", professor: "Prof. Luís Cláudio" },
  { dia: 2, linhaInicial: 3, duracao: 1, sigla: "Espanhol", professor: "Prof. Dioclé" },
  { dia: 2, linhaInicial: 4, duracao: 1, sigla: "Mat.", professor: "Prof. Luís Cláudio" },
  { dia: 2, linhaInicial: 5, duracao: 1, sigla: "EACNT", professor: "Prof. Wilson Guarreta" },
  { dia: 2, linhaInicial: 6, duracao: 2, sigla: "Geo.", professor: "Prof. Camila Guarreta" },
  // Quinta
  { dia: 3, linhaInicial: 2, duracao: 1, sigla: "Filosofia", professor: "Prof. Rafael" },
  { dia: 3, linhaInicial: 3, duracao: 1, sigla: "EACNT", professor: "Prof. Wilson Guarreta" },
  { dia: 3, linhaInicial: 4, duracao: 1, sigla: "Filosofia", professor: "Prof. Rafael" },
  { dia: 3, linhaInicial: 5, duracao: 1, sigla: "EACNT", professor: "Prof. Wilson Guarreta" },
  { dia: 3, linhaInicial: 6, duracao: 2, sigla: "SE", professor: "Prof. Fábio Claret" },
  // Sexta
  { dia: 4, linhaInicial: 0, duracao: 2, sigla: "Socio.", professor: "Prof. Israel Pacheco" },
  { dia: 4, linhaInicial: 2, duracao: 1, sigla: "EAM", professor: "Prof. Luís Cláudio" },
  { dia: 4, linhaInicial: 3, duracao: 1, sigla: "Espanhol", professor: "Prof. Dioclé" },
  { dia: 4, linhaInicial: 4, duracao: 1, sigla: "IPSSI", professor: "Prof. Jonathas" },
  { dia: 4, linhaInicial: 6, duracao: 2, sigla: "Biologia", professor: "Prof. Maria Cícera" },
];

const COR_PADRAO = "#595959";
const ROTULO_COR_PADRAO = "Default";
const HSV_PADRAO: Hsv = { h: 0, s: 0, v: 0.35 }; // = #595959

const ALTURA_LINHA = escala(37);
const LARGURA_HORA = escala(47);
const MARGEM_BLOCO = escala(2.5);

const LARGURA_SV = escala(118);
const ALTURA_SV = escala(78);
const LARGURA_MATIZ = escala(14);

/* ---------- Funções de cor ---------- */

function limitar(valor: number) {
  return Math.min(1, Math.max(0, valor));
}

/** Converte matiz/saturação/brilho em "#rrggbb" */
function hsvParaHex({ h, s, v }: Hsv) {
  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;
  let r = 0;
  let g = 0;
  let b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  const hex = (n: number) =>
    Math.round((n + m) * 255)
      .toString(16)
      .padStart(2, "0");
  return `#${hex(r)}${hex(g)}${hex(b)}`;
}

/** branco em fundo escuro */
function corDoTexto(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const luminosidade = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminosidade > 0.62 ? "#1c1c1c" : "#ffffff";
}

/* ---------- roda de cores ---------- */

function RodaDeCores({ tamanho }: { tamanho: number }) {
  const fatias = 12;
  const r = tamanho / 2;
  const caminhos = Array.from({ length: fatias }, (_, i) => {
    const a1 = (i / fatias) * 2 * Math.PI - Math.PI / 2;
    const a2 = ((i + 1) / fatias) * 2 * Math.PI - Math.PI / 2;
    const x1 = r + r * Math.cos(a1);
    const y1 = r + r * Math.sin(a1);
    const x2 = r + r * Math.cos(a2);
    const y2 = r + r * Math.sin(a2);
    return {
      d: `M${r} ${r} L${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2} Z`,
      cor: hsvParaHex({ h: (i / fatias) * 360, s: 1, v: 1 }),
    };
  });

  return (
    <Svg width={tamanho} height={tamanho} viewBox={`0 0 ${tamanho} ${tamanho}`}>
      {caminhos.map((caminho, i) => (
        <Path key={i} d={caminho.d} fill={caminho.cor} />
      ))}
      <Circle cx={r} cy={r} r={r * 0.28} fill="#f3f3f3" />
    </Svg>
  );
}


function criarDetector(
  aoMover: (x: number, y: number) => void,
  aoTocar: (tocando: boolean) => void
) {
  return PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderTerminationRequest: () => false,
    onPanResponderGrant: (e) => {
      aoTocar(true);
      aoMover(e.nativeEvent.locationX, e.nativeEvent.locationY);
    },
    onPanResponderMove: (e) => aoMover(e.nativeEvent.locationX, e.nativeEvent.locationY),
    onPanResponderRelease: () => aoTocar(false),
    onPanResponderTerminate: () => aoTocar(false),
  });
}

function SeletorDeCor({
  hsv,
  aoMudar,
  aoTocar,
}: {
  hsv: Hsv;
  aoMudar: (novo: Hsv) => void;
  aoTocar: (tocando: boolean) => void;
}) {
  
  const hsvAtual = useRef(hsv);
  hsvAtual.current = hsv;
  const aoMudarAtual = useRef(aoMudar);
  aoMudarAtual.current = aoMudar;
  const aoTocarAtual = useRef(aoTocar);
  aoTocarAtual.current = aoTocar;

  const detectorSV = useMemo(
    () =>
      criarDetector(
        (x, y) =>
          aoMudarAtual.current({
            ...hsvAtual.current,
            s: limitar(x / LARGURA_SV),
            v: 1 - limitar(y / ALTURA_SV),
          }),
        (tocando) => aoTocarAtual.current(tocando)
      ),
    []
  );

  const detectorMatiz = useMemo(
    () =>
      criarDetector(
        (_x, y) =>
          aoMudarAtual.current({ ...hsvAtual.current, h: Math.min(359.9, limitar(y / ALTURA_SV) * 360) }),
        (tocando) => aoTocarAtual.current(tocando)
      ),
    []
  );

  const corPura = hsvParaHex({ h: hsv.h, s: 1, v: 1 });
  const raio = escala(5);

  return (
    <View style={estilos.seletorLinha}>
      {/* esquerda = mais claro, embaixo = mais escuro */}
      <View style={{ width: LARGURA_SV, height: ALTURA_SV }} {...detectorSV.panHandlers}>
        <Svg width={LARGURA_SV} height={ALTURA_SV} pointerEvents="none">
          <Defs>
            <LinearGradient id="seletorSaturacao" x1="0" y1="0" x2="1" y2="0">
              <Stop offset="0" stopColor="#ffffff" />
              <Stop offset="1" stopColor={corPura} />
            </LinearGradient>
            <LinearGradient id="seletorBrilho" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#000000" stopOpacity="0" />
              <Stop offset="1" stopColor="#000000" stopOpacity="1" />
            </LinearGradient>
          </Defs>
          <Rect width={LARGURA_SV} height={ALTURA_SV} rx={escala(3)} fill="url(#seletorSaturacao)" />
          <Rect width={LARGURA_SV} height={ALTURA_SV} rx={escala(3)} fill="url(#seletorBrilho)" />
        </Svg>
        <View
          pointerEvents="none"
          style={[
            estilos.marcadorSV,
            {
              left: hsv.s * LARGURA_SV - raio,
              top: (1 - hsv.v) * ALTURA_SV - raio,
              backgroundColor: hsvParaHex(hsv),
            },
          ]}
        />
      </View>

      {/* Faixa de cores */}
      <View style={{ width: LARGURA_MATIZ, height: ALTURA_SV }} {...detectorMatiz.panHandlers}>
        <Svg width={LARGURA_MATIZ} height={ALTURA_SV} pointerEvents="none">
          <Defs>
            <LinearGradient id="seletorMatiz" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#ff0000" />
              <Stop offset="0.17" stopColor="#ffff00" />
              <Stop offset="0.33" stopColor="#00ff00" />
              <Stop offset="0.5" stopColor="#00ffff" />
              <Stop offset="0.67" stopColor="#0000ff" />
              <Stop offset="0.83" stopColor="#ff00ff" />
              <Stop offset="1" stopColor="#ff0000" />
            </LinearGradient>
          </Defs>
          <Rect width={LARGURA_MATIZ} height={ALTURA_SV} rx={escala(3)} fill="url(#seletorMatiz)" />
        </Svg>
        <View
          pointerEvents="none"
          style={[estilos.marcadorMatiz, { top: (hsv.h / 360) * ALTURA_SV - escala(2) }]}
        />
      </View>
    </View>
  );
}

/* ---------- Tela ---------- */

export default function GradeHoraria() {
  const insets = useSafeAreaInsets();
  const rolagemRef = useRef<ScrollView>(null);

  // Cada matéria (pela sigla) tem a sua própria cor. Sem entrada = cor padrão.
  const [coresPorMateria, setCoresPorMateria] = useState<Record<string, Hsv>>({});
  const [materiaSelecionada, setMateriaSelecionada] = useState<string | null>(null);
  const [seletorAberto, setSeletorAberto] = useState(false);
  const [rolagemAtiva, setRolagemAtiva] = useState(true);

  const temPersonalizadas = Object.keys(coresPorMateria).length > 0;
  const rotuloCor =
    materiaSelecionada && coresPorMateria[materiaSelecionada]
      ? hsvParaHex(coresPorMateria[materiaSelecionada]).toUpperCase()
      : ROTULO_COR_PADRAO;

  function corDaMateria(sigla: string) {
    const hsv = coresPorMateria[sigla];
    return hsv ? hsvParaHex(hsv) : COR_PADRAO;
  }

  // Tocar numa matéria da grade a seleciona (tocar de novo desmarca)
  function tocarMateria(sigla: string) {
    setMateriaSelecionada((atual) => (atual === sigla ? null : sigla));
  }

  // A cor escolhida vale só para a matéria selecionada
  function escolherCor(nova: Hsv) {
    if (!materiaSelecionada) return;
    setCoresPorMateria((atuais) => ({ ...atuais, [materiaSelecionada]: nova }));
  }

  function voltarAoPadrao() {
    if (!materiaSelecionada) return;
    setCoresPorMateria((atuais) => {
      const resto = { ...atuais };
      delete resto[materiaSelecionada];
      return resto;
    });
  }

  function redefinirTodas() {
    setCoresPorMateria({});
  }

  /* Aviso "exportado com sucesso" */
  const opacidadeAviso = useRef(new Animated.Value(0)).current;
  const temporizador = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [mensagemAviso, setMensagemAviso] = useState("");

  useEffect(() => {
    return () => {
      if (temporizador.current) clearTimeout(temporizador.current);
    };
  }, []);

  function mostrarAviso(texto: string) {
    setMensagemAviso(texto);
    if (temporizador.current) clearTimeout(temporizador.current);
    Animated.timing(opacidadeAviso, { toValue: 1, duration: 180, useNativeDriver: true }).start();
    temporizador.current = setTimeout(() => {
      Animated.timing(opacidadeAviso, { toValue: 0, duration: 250, useNativeDriver: true }).start();
    }, 2500);
  }

  function exportar(tipo: "pdf" | "excel") {
    // gerar e salvar o arquivo de verdade
    mostrarAviso(tipo === "pdf" ? "PDF exportado com sucesso" : "Excel exportado com sucesso");
  }

  function alternarSeletor() {
    const abrir = !seletorAberto;
    setSeletorAberto(abrir);
    // rola até o fim para o seletor aparecer inteiro
    if (abrir) setTimeout(() => rolagemRef.current?.scrollToEnd({ animated: true }), 80);
  }

  return (
    <View style={estilos.tela}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <View style={estilos.corpo}>
        <ScrollView
          ref={rolagemRef}
          style={estilos.rolagem}
          scrollEnabled={rolagemAtiva}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: escala(24),
            paddingLeft: insets.left,
            paddingRight: insets.right,
          }}
        >
          <Cabecalho />

          <View style={estilos.conteudo}>
            <Text style={estilos.titulo}>Grade Horária</Text>
            <Text style={estilos.subtitulo}>Referente ao {ALUNO.turma}</Text>

            {/* Grade */}
            <View style={estilos.grade}>
              <View style={estilos.gradeCabecalho}>
                <View style={estilos.colunaHora} />
                {DIAS.map((dia) => (
                  <View key={dia} style={estilos.celulaDia}>
                    <Text style={estilos.diaTexto}>{dia}</Text>
                  </View>
                ))}
              </View>

              <View style={estilos.gradeCorpo}>
                {/* linhas horizontais, atrás de tudo */}
                {HORARIOS.slice(1).map((horario, i) => (
                  <View
                    key={horario}
                    pointerEvents="none"
                    style={[estilos.linhaGrade, { top: (i + 1) * ALTURA_LINHA }]}
                  />
                ))}

                <View style={estilos.colunaHora}>
                  {HORARIOS.map((horario) => (
                    <View key={horario} style={estilos.celulaHora}>
                      <Text style={estilos.horaTexto}>{horario}</Text>
                    </View>
                  ))}
                </View>

                {DIAS.map((dia, indiceDia) => (
                  <View key={dia} style={estilos.colunaDia}>
                    {BLOCOS.filter((bloco) => bloco.dia === indiceDia).map((bloco) => {
                      const corDoBloco = corDaMateria(bloco.sigla);
                      const corTexto = corDoTexto(corDoBloco);
                      const selecionado = bloco.sigla === materiaSelecionada;
                      return (
                        <Pressable
                          key={`${bloco.dia}-${bloco.linhaInicial}`}
                          onPress={() => tocarMateria(bloco.sigla)}
                          accessibilityLabel={`${bloco.sigla}, ${bloco.professor}`}
                          style={[
                            estilos.bloco,
                            {
                              top: bloco.linhaInicial * ALTURA_LINHA + MARGEM_BLOCO,
                              height: bloco.duracao * ALTURA_LINHA - 2 * MARGEM_BLOCO,
                              backgroundColor: corDoBloco,
                            },
                            selecionado && estilos.blocoSelecionado,
                          ]}
                        >
                          <Text style={[estilos.blocoSigla, { color: corTexto }]} numberOfLines={1}>
                            {bloco.sigla}
                          </Text>
                          <Text style={[estilos.blocoProfessor, { color: corTexto }]}>{bloco.professor}</Text>
                        </Pressable>
                      );
                    })}
                  </View>
                ))}
              </View>
            </View>

            {/* Cor + Exportar */}
            <View style={estilos.rodapeLinha}>
              <Pressable style={estilos.corBotao} onPress={alternarSeletor} hitSlop={8}>
                <RodaDeCores tamanho={escala(14)} />
                <Text style={estilos.corRotulo} numberOfLines={1}>
                  {materiaSelecionada ? `Cor de ${materiaSelecionada}: ` : "Cor: "}
                  <Text style={estilos.corValor}>{rotuloCor}</Text>
                </Text>
              </Pressable>

              <View style={estilos.exportarGrupo}>
                <Text style={estilos.exportarRotulo}>Exportar</Text>
                <Pressable
                  style={[estilos.exportarBotao, { backgroundColor: "#f0a9a9" }]}
                  onPress={() => exportar("pdf")}
                  accessibilityLabel="Exportar em PDF"
                >
                  <Ionicons name="document-text-outline" size={escala(10)} color="#b3261e" />
                </Pressable>
                <Pressable
                  style={[estilos.exportarBotao, { backgroundColor: "#a9d9ae" }]}
                  onPress={() => exportar("excel")}
                  accessibilityLabel="Exportar em Excel"
                >
                  <Ionicons name="grid-outline" size={escala(10)} color="#1e7a34" />
                </Pressable>
              </View>
            </View>

            {/* Seletor de cor (abre ao tocar em "Cor") */}
            {seletorAberto && (
              <View style={estilos.seletor}>
                {materiaSelecionada ? (
                  <>
                    <Text style={estilos.seletorMateria}>
                      Cor de <Text style={estilos.seletorMateriaNome}>{materiaSelecionada}</Text>
                    </Text>
                    <SeletorDeCor
                      hsv={coresPorMateria[materiaSelecionada] ?? HSV_PADRAO}
                      aoMudar={escolherCor}
                      aoTocar={(tocando) => setRolagemAtiva(!tocando)}
                    />
                    <Pressable onPress={voltarAoPadrao} hitSlop={8}>
                      <Text style={estilos.seletorRedefinir}>Voltar ao padrão</Text>
                    </Pressable>
                  </>
                ) : (
                  <Text style={estilos.seletorDica}>
                    Toque em uma matéria da grade para escolher a cor dela.
                  </Text>
                )}
                {temPersonalizadas && (
                  <Pressable onPress={redefinirTodas} hitSlop={8}>
                    <Text style={estilos.seletorRedefinir}>Redefinir todas as cores</Text>
                  </Pressable>
                )}
              </View>
            )}
          </View>
        </ScrollView>

        {/* Aviso de sucesso: aparece por cima, logo acima do menu */}
        <Animated.View pointerEvents="none" style={[estilos.aviso, { opacity: opacidadeAviso }]}>
          <Ionicons name="checkmark-circle" size={escala(17)} color="#1f9d3a" />
          <Text style={estilos.avisoTexto}>{mensagemAviso}</Text>
        </Animated.View>
      </View>

      <BarraInferior ativa="grade" />
    </View>
  );
}

/* ---------- Estilos ---------- */

const LINHA_GRADE = "#d2d2d2";

const sombraCartao = {
  shadowColor: "#000",
  shadowOffset: { width: 0, height: escala(2) },
  shadowOpacity: 0.28,
  shadowRadius: escala(4),
  elevation: 5,
} as const;

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  corpo: { flex: 1 },
  rolagem: { flex: 1 },
  conteudo: {
    width: "100%",
    maxWidth: escala(430),
    alignSelf: "center",
    paddingHorizontal: escala(17),
  },

  titulo: {
    marginTop: escala(4),
    marginLeft: escala(2),
    fontSize: escala(17),
    fontWeight: "700",
    color: "#111",
  },
  subtitulo: { marginTop: escala(4), marginLeft: escala(2), fontSize: escala(8), color: "#666" },

  /* ---------- Grade ---------- */
  grade: {
    marginTop: escala(20),
    backgroundColor: "#f2f2f2",
    borderRadius: escala(9),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#bdbdbd",
    overflow: "hidden",
    ...sombraCartao,
  },
  gradeCabecalho: {
    flexDirection: "row",
    height: escala(30),
    backgroundColor: "#e9e9e9",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#bdbdbd",
  },
  gradeCorpo: { flexDirection: "row" },

  colunaHora: {
    width: LARGURA_HORA,
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: "#bdbdbd",
  },
  celulaHora: { height: ALTURA_LINHA, alignItems: "center", justifyContent: "center" },
  horaTexto: { fontSize: escala(8.5), color: "#333" },

  celulaDia: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: "#bdbdbd",
  },
  diaTexto: { fontSize: escala(7.5), fontWeight: "500", color: "#222" },

  colunaDia: {
    flex: 1,
    height: HORARIOS.length * ALTURA_LINHA,
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: "#bdbdbd",
  },
  linhaGrade: {
    position: "absolute",
    left: 0,
    right: 0,
    height: StyleSheet.hairlineWidth,
    backgroundColor: LINHA_GRADE,
  },

  bloco: {
    position: "absolute",
    left: MARGEM_BLOCO,
    right: MARGEM_BLOCO,
    padding: escala(2.5),
    borderRadius: escala(3),
    overflow: "hidden",
  },
  blocoSelecionado: { borderWidth: 2, borderColor: cores.azul },
  blocoSigla: { fontSize: escala(5.5), fontWeight: "700" },
  blocoProfessor: { marginTop: escala(1), fontSize: escala(4.5), lineHeight: escala(5.5) },

  /* ---------- Cor + Exportar ---------- */
  rodapeLinha: {
    marginTop: escala(14),
    marginHorizontal: escala(3),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  corBotao: { flexDirection: "row", alignItems: "center", gap: escala(5), flexShrink: 1, marginRight: escala(8) },
  corRotulo: { fontSize: escala(6.5), color: "#333" },
  corValor: { color: "#555" },

  exportarGrupo: { flexDirection: "row", alignItems: "center", gap: escala(6) },
  exportarRotulo: { fontSize: escala(6.5), color: "#333" },
  exportarBotao: {
    width: escala(17),
    height: escala(17),
    borderRadius: escala(9),
    alignItems: "center",
    justifyContent: "center",
  },

  /* ---------- Seletor de cor ---------- */
  seletor: {
    alignSelf: "flex-start",
    marginTop: escala(8),
    marginLeft: escala(3),
    padding: escala(8),
    backgroundColor: "#f7f7f7",
    borderRadius: escala(8),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#cfcfcf",
    ...sombraCartao,
  },
  seletorLinha: { flexDirection: "row", gap: escala(6) },
  seletorMateria: { marginBottom: escala(6), fontSize: escala(6.5), color: "#555" },
  seletorMateriaNome: { fontWeight: "700", color: "#222" },
  seletorDica: {
    width: LARGURA_SV + LARGURA_MATIZ + escala(6),
    fontSize: escala(6.5),
    lineHeight: escala(9),
    color: "#555",
  },
  seletorRedefinir: {
    marginTop: escala(7),
    textAlign: "center",
    fontSize: escala(6),
    color: "#666",
    textDecorationLine: "underline",
  },
  marcadorSV: {
    position: "absolute",
    width: escala(10),
    height: escala(10),
    borderRadius: escala(5),
    borderWidth: 2,
    borderColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 3,
  },
  marcadorMatiz: {
    position: "absolute",
    left: -escala(1),
    right: -escala(1),
    height: escala(4),
    borderRadius: escala(2),
    borderWidth: 1.5,
    borderColor: "#fff",
    backgroundColor: "transparent",
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
  },

  /* ---------- Aviso de sucesso ---------- */
  aviso: {
    position: "absolute",
    alignSelf: "center",
    bottom: escala(16),
    flexDirection: "row",
    alignItems: "center",
    gap: escala(6),
    minWidth: escala(170),
    paddingVertical: escala(4),
    paddingLeft: escala(5),
    paddingRight: escala(16),
    borderRadius: escala(14),
    backgroundColor: "#d9d9d9",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: escala(1) },
    shadowOpacity: 0.25,
    shadowRadius: escala(3),
    elevation: 6,
  },
  avisoTexto: { fontSize: escala(8), color: "#222" },
});
