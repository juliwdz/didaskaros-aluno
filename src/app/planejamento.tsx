import { Ionicons } from "@expo/vector-icons";
import { Alert, Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import IconeRelogio from "../assets/svg/relogio.svg";
import BarraInferior from "../BarraInferior";
import Cabecalho from "../Cabecalho";
import { cores, escala } from "../tema";

/* ---------- Tipos ---------- */

type Disponibilidade = "total" | "parcial" | "indisponivel";

interface Celula {
  estado: Disponibilidade;
  horario?: string; // aparece pequeno no canto
}

interface Periodo {
  nome: string;
  faixa: string;
  celulas: Celula[];
}

/* ---------- dados de exemplo  ---------- */

const DIAS = ["Segundas", "Terças", "Quintas", "Sextas"];

const PERIODOS: Periodo[] = [
  {
    nome: "Manhã",
    faixa: "7h – 12h",
    celulas: [
      { estado: "total", horario: "7h – 12h" },
      { estado: "parcial", horario: "9h – 12h" },
      { estado: "indisponivel" },
      { estado: "parcial", horario: "7h – 10h" },
    ],
  },
  {
    nome: "Tarde",
    faixa: "13h – 17h",
    celulas: [
      { estado: "total", horario: "13h – 17h" },
      { estado: "total", horario: "13h – 17h" },
      { estado: "parcial", horario: "15h – 17h" },
      { estado: "total", horario: "13h – 17h" },
    ],
  },
  {
    nome: "Noite",
    faixa: "18h – 22h",
    celulas: [
      { estado: "indisponivel" },
      { estado: "indisponivel" },
      { estado: "total", horario: "18h – 22h" },
      { estado: "indisponivel" },
    ],
  },
];

const COR_DISPONIBILIDADE: Record<Disponibilidade, string> = {
  total: "#6f9a3b", // verde escuro
  parcial: "#b6d48b", // verde claro
  indisponivel: "#b01d24", 
};

const HORAS_DISPONIVEIS_TOTAIS = 36;
const MINUTOS_PARA_PROXIMA_AULA = 0;
const INTERSTICIO_ATUAL = 8;
const INTERSTICIO_MINIMO = 11;
const HORAS_TRABALHADAS_HOJE = 2;
const HORAS_DIARIAS = 6;
const CARGA_CUMPRIDA = 27;
const CARGA_SEMANAL = 36;

const DIAS_DA_SEMANA = [
  "domingo",
  "segunda-feira",
  "terça-feira",
  "quarta-feira",
  "quinta-feira",
  "sexta-feira",
  "sábado",
];

/** sempre a data de hoje */
function textoDeHoje() {
  const hoje = new Date();
  const dia = String(hoje.getDate()).padStart(2, "0");
  const mes = String(hoje.getMonth() + 1).padStart(2, "0");
  return `Hoje, ${DIAS_DA_SEMANA[hoje.getDay()]} - ${dia}/${mes}/${hoje.getFullYear()}`;
}

/* ---------- Subcomponentes ---------- */

function BarraProgresso({ valor, total }: { valor: number; total: number }) {
  const porcentagem = Math.min(100, (valor / total) * 100);
  return (
    <View style={estilos.progressoFundo}>
      <View style={[estilos.progressoPreenchido, { width: `${porcentagem}%` }]} />
    </View>
  );
}

/* ---------- Tela ---------- */

export default function Planejamento() {
  const insets = useSafeAreaInsets();

  return (
    <View style={estilos.tela}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <ScrollView
        style={estilos.rolagem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: escala(24),
          paddingLeft: insets.left,
          paddingRight: insets.right,
        }}
      >
        <Cabecalho />

        <View style={estilos.conteudo}>
          <Text style={estilos.titulo}>Planejamento</Text>
          <Text style={estilos.subtitulo}>Planejamento atual</Text>

          {/* Tabela de disponibilidade */}
          <View style={estilos.tabela}>
            <View style={[estilos.tabelaLinha, estilos.tabelaCabecalho]}>
              <View style={estilos.celulaRotulo}>
                <Text style={estilos.disponivelEm}>Disponível em</Text>
              </View>
              {DIAS.map((dia) => (
                <View key={dia} style={estilos.celulaDia}>
                  <Text style={estilos.diaTexto}>{dia}</Text>
                </View>
              ))}
            </View>

            {PERIODOS.map((periodo, indice) => (
              <View
                key={periodo.nome}
                style={[
                  estilos.tabelaLinha,
                  estilos.tabelaLinhaDados,
                  indice === PERIODOS.length - 1 && estilos.tabelaLinhaUltima,
                ]}
              >
                <View style={estilos.celulaRotulo}>
                  <Text style={estilos.periodoNome}>{periodo.nome}</Text>
                  <Text style={estilos.periodoFaixa}>{periodo.faixa}</Text>
                </View>
                {periodo.celulas.map((celula, posicao) => (
                  <View key={posicao} style={estilos.celulaDados}>
                    <View
                      style={[
                        estilos.barraDisponibilidade,
                        { backgroundColor: COR_DISPONIBILIDADE[celula.estado] },
                      ]}
                    >
                      {!!celula.horario && (
                        <Text style={estilos.barraDisponibilidadeTexto}>{celula.horario}</Text>
                      )}
                    </View>
                  </View>
                ))}
              </View>
            ))}
          </View>

          <Text style={estilos.legenda}>
            Horas disponíveis totais:{" "}
            <Text style={estilos.legendaValor}>{HORAS_DISPONIVEIS_TOTAIS}h semanais</Text>
          </Text>

          {/* Próxima aula + Interstício */}
          <View style={[estilos.linha, { marginTop: escala(36) }]}>
            <View style={[estilos.cartao, estilos.cartaoPequeno]}>
              <View style={estilos.cartaoTituloLinha}>
                <Ionicons name="school" size={escala(13)} color="#333" />
                <Text style={estilos.cartaoTitulo} numberOfLines={1} adjustsFontSizeToFit>
                  Próxima aula
                </Text>
              </View>
              <View style={estilos.proximaCorpo}>
                <Text style={estilos.textoPequeno}>Em</Text>
                <Text style={estilos.numeroGigante}>
                  {String(MINUTOS_PARA_PROXIMA_AULA).padStart(2, "0")}
                </Text>
                <Text style={estilos.textoPequeno}>minutos</Text>
              </View>
              <Pressable onPress={() => { /* TODO: abrir a grade horária */ }}>
                <Text style={estilos.linkPequeno}>Visualizar grade horária</Text>
              </Pressable>
            </View>

            <View style={[estilos.cartao, estilos.cartaoPequeno]}>
              <View style={estilos.cartaoTituloLinha}>
                <Ionicons name="hourglass" size={escala(12)} color="#333" />
                <Text style={estilos.cartaoTitulo} numberOfLines={1} adjustsFontSizeToFit>
                  Interstício
                </Text>
                <Pressable
                  hitSlop={8}
                  onPress={() =>
                    // TODO: confirmar o texto oficial com o professor/orientador
                    Alert.alert(
                      "Interstício",
                      "Intervalo de descanso entre o fim de um dia de trabalho e o início do seguinte."
                    )
                  }
                >
                  <Ionicons name="information-circle-outline" size={escala(9)} color="#999" />
                </Pressable>
              </View>
              <Text style={estilos.numeroLinha} numberOfLines={1}>
                <Text style={estilos.numeroGrande}>{INTERSTICIO_ATUAL}</Text>
                <Text style={estilos.textoMedio}> / {INTERSTICIO_MINIMO}h entre aulas</Text>
              </Text>
              <BarraProgresso valor={INTERSTICIO_ATUAL} total={INTERSTICIO_MINIMO} />
            </View>
          </View>

          {/* Horas trabalhadas */}
          <View style={[estilos.linha, { marginTop: escala(23) }]}>
            <View style={[estilos.cartao, estilos.cartaoPequeno]}>
              <View style={estilos.cartaoTituloLinha}>
                <IconeRelogio width={escala(14)} height={escala(14)} />
                <Text style={estilos.cartaoTitulo}>Horas trabalhadas</Text>
              </View>
              <Text style={estilos.dataHoje}>{textoDeHoje()}</Text>
              <Text style={estilos.numeroLinha}>
                <Text style={estilos.numeroGrande}>{HORAS_TRABALHADAS_HOJE}</Text>
                <Text style={estilos.textoMedio}> /{HORAS_DIARIAS}h diárias</Text>
              </Text>
              <BarraProgresso valor={HORAS_TRABALHADAS_HOJE} total={HORAS_DIARIAS} />
            </View>
          </View>

          {/* Avisos + Carga horária semanal */}
          <View style={[estilos.linha, { marginTop: escala(38) }]}>
            <Pressable
              onPress={() => { /* TODO: abrir os avisos de mudança de planejamento */ }}
              style={({ pressed }) => [
                estilos.cartao,
                estilos.cartaoPequeno,
                estilos.avisosCartao,
                pressed && { opacity: 0.85 },
              ]}
            >
              <Ionicons
                name="open-outline"
                size={escala(10)}
                color="#999"
                style={estilos.avisosIcone}
              />
              <Text style={estilos.avisosTexto}>{"Avisos de\nmudança de\nplanejamento"}</Text>
            </Pressable>

            <View style={[estilos.cartao, estilos.cartaoPequeno]}>
              <Text style={estilos.cartaoTituloNormal} numberOfLines={1} adjustsFontSizeToFit>
                Carga Horária Semanal
              </Text>
              <Text style={estilos.numeroLinha} numberOfLines={1}>
                <Text style={estilos.numeroGrande}>{CARGA_CUMPRIDA}</Text>
                <Text style={estilos.textoMedio}> / {CARGA_SEMANAL}h semanais</Text>
              </Text>
              <BarraProgresso valor={CARGA_CUMPRIDA} total={CARGA_SEMANAL} />
            </View>
          </View>
        </View>
      </ScrollView>

      <BarraInferior ativa="turmas" />
    </View>
  );
}

/* ---------- Estilos ---------- */

const LINHA_TABELA = "#a9bcef";

const sombraCartao = {
  shadowColor: "#000",
  shadowOffset: { width: 0, height: escala(2) },
  shadowOpacity: 0.28,
  shadowRadius: escala(4),
  elevation: 5,
} as const;

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  rolagem: { flex: 1 },
  conteudo: {
    width: "100%",
    maxWidth: escala(430),
    alignSelf: "center",
    paddingHorizontal: escala(17),
  },

  titulo: {
    marginTop: escala(14),
    marginLeft: escala(1),
    fontSize: escala(16.5),
    fontWeight: "700",
    color: "#111",
  },
  subtitulo: { marginTop: escala(12), marginLeft: escala(1), fontSize: escala(10), color: "#222" },

  /* ---------- Tabela ---------- */
  tabela: {
    marginTop: escala(10),
    marginHorizontal: -escala(5),
    borderWidth: 1,
    borderColor: "#5b7fe0",
    borderRadius: escala(6),
    overflow: "hidden",
    backgroundColor: "#eaf0fc",
  },
  tabelaLinha: {
    flexDirection: "row",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: LINHA_TABELA,
  },
  tabelaCabecalho: { height: escala(20), backgroundColor: "#dce6fb" },
  tabelaLinhaDados: { height: escala(25) },
  tabelaLinhaUltima: { borderBottomWidth: 0 },

  celulaRotulo: {
    width: escala(58),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#dce6fb",
  },
  disponivelEm: { fontSize: escala(6), color: "#222" },
  periodoNome: { fontSize: escala(6.5), fontWeight: "600", color: "#111" },
  periodoFaixa: { fontSize: escala(5), color: "#444" },

  celulaDia: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderLeftWidth: StyleSheet.hairlineWidth,
    borderLeftColor: LINHA_TABELA,
  },
  diaTexto: { fontSize: escala(6.5), color: "#222" },

  celulaDados: {
    flex: 1,
    paddingHorizontal: escala(5),
    paddingVertical: escala(4),
    borderLeftWidth: StyleSheet.hairlineWidth,
    borderLeftColor: LINHA_TABELA,
  },
  barraDisponibilidade: {
    flex: 1,
    borderRadius: escala(3),
    justifyContent: "flex-end",
    alignItems: "flex-end",
    paddingHorizontal: escala(3),
    paddingBottom: escala(1),
  },
  barraDisponibilidadeTexto: { fontSize: escala(4.5), color: "#fff" },

  legenda: { alignSelf: "flex-end", marginTop: escala(5), fontSize: escala(5.5), color: "#444" },
  legendaValor: { color: "#777" },

  /* ---------- Cartões ---------- */
  linha: {
    flexDirection: "row",
    gap: escala(12),
    marginHorizontal: escala(3),
    alignItems: "stretch",
  },
  cartao: {
    backgroundColor: cores.cartao,
    borderRadius: escala(12),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: cores.cartaoBorda,
    ...sombraCartao,
  },
  cartaoPequeno: {
    flex: 1,
    paddingHorizontal: escala(11),
    paddingVertical: escala(9),
    minHeight: escala(70),
  },

  cartaoTituloLinha: { flexDirection: "row", alignItems: "center", gap: escala(5) },
  cartaoTitulo: { flexShrink: 1, fontSize: escala(10), fontWeight: "700", color: "#222" },
  cartaoTituloNormal: { fontSize: escala(9), color: "#222" },

  textoPequeno: { fontSize: escala(6.5), color: "#444" },
  textoMedio: { fontSize: escala(7.5), color: "#444" },
  numeroGrande: { fontSize: escala(25), fontWeight: "700", color: "#3a3a3a" },
  numeroGigante: { fontSize: escala(28), fontWeight: "700", color: "#3a3a3a" },
  numeroLinha: { marginTop: escala(4) },

  proximaCorpo: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "center",
    gap: escala(4),
    marginTop: escala(4),
  },
  linkPequeno: {
    marginTop: escala(2),
    textAlign: "center",
    fontSize: escala(5.5),
    color: "#777",
    textDecorationLine: "underline",
  },
  dataHoje: { marginTop: escala(3), fontSize: escala(7), color: "#555" },

  progressoFundo: {
    height: escala(4),
    marginTop: escala(5),
    borderRadius: escala(2),
    backgroundColor: cores.azulFundo,
    overflow: "hidden",
  },
  progressoPreenchido: { height: "100%", borderRadius: escala(2), backgroundColor: cores.azulBarra },

  avisosCartao: { justifyContent: "center" },
  avisosIcone: { position: "absolute", top: escala(7), right: escala(8) },
  avisosTexto: { fontSize: escala(8.5), fontWeight: "700", color: "#222", lineHeight: escala(11) },
});
