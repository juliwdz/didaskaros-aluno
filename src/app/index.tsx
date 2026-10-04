import { useRouter } from "expo-router";
import { Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import IconePrancheta from "../assets/svg/prancheta.svg";
import IconeRelogio from "../assets/svg/relogio.svg";
import BarraInferior from "../BarraInferior";
import Cabecalho from "../Cabecalho";
import { cores, escala } from "../tema";

/* ---------- Tipos ---------- */

interface Aula {
  id: string;
  materia: string;
  inicio: string;
  fim: string;
  professor: string;
  cor: string;
  passada?: boolean;
}

interface HorarioLivre {
  dia: string;
  horarios: string[];
}

interface QuantidadeDia {
  dia: string;
  total: number;
}

/* ---------- Dados fixos da tela ---------- */

const NOME_USUARIO = "Márcio Donizetti";
const CARGA_CUMPRIDA = 27;
const CARGA_SEMANAL = 36;

const AULAS_ESQUERDA: Aula[] = [
  { id: "1", materia: "Física", inicio: "7:30", fim: "8:20", professor: "Prof. Márcio Donizetti", cor: cores.vermelho, passada: true },
  { id: "2", materia: "Química", inicio: "8:20", fim: "9:10", professor: "Prof. Wilson Guarreta", cor: cores.vermelho },
  { id: "3", materia: "APS", inicio: "9:10", fim: "10:00", professor: "Prof. Paulo R. Neves", cor: cores.ciano },
  { id: "4", materia: "APS", inicio: "10:20", fim: "11:10", professor: "Prof. Paulo R. Neves", cor: cores.ciano },
];

const AULAS_DIREITA: Aula[] = [
  { id: "5", materia: "Biologia", inicio: "11:10", fim: "12:00", professor: "Prof. Maria Cícera", cor: cores.vermelho },
  { id: "6", materia: "Biologia", inicio: "12:00", fim: "12:50", professor: "Prof. Maria Cícera", cor: cores.vermelho },
  { id: "7", materia: "PW III", inicio: "13:50", fim: "14:40", professor: "Prof. Fábio Claret", cor: cores.ciano },
  { id: "8", materia: "PW III", inicio: "14:40", fim: "15:30", professor: "Prof. Fábio Claret", cor: cores.ciano },
];

const HORARIOS_LIVRES: HorarioLivre[] = [
  { dia: "Seg", horarios: ["15:30", "12:50"] },
  { dia: "Ter", horarios: ["10:20", "12:50", "15:30"] },
  { dia: "Qua", horarios: ["12:50", "14:40"] },
  { dia: "Qui", horarios: ["08:20", "09:10"] },
  { dia: "Sex", horarios: ["11:10", "12:00"] },
];

const QUANTIDADE_AULAS: QuantidadeDia[] = [
  { dia: "Seg", total: 9 },
  { dia: "Ter", total: 7 },
  { dia: "Qua", total: 5 },
  { dia: "Qui", total: 4 },
  { dia: "Sex", total: 2 },
];

/* ---------- Subcomponentes ---------- */

function CartaoAula({ aula }: { aula: Aula }) {
  const passada = aula.passada;
  return (
    <View style={[estilos.aula, passada && estilos.aulaPassada]}>
      <View style={[estilos.aulaBarra, { backgroundColor: aula.cor }]} />
      <View style={estilos.aulaInfo}>
        <Text style={[estilos.aulaMateria, passada && estilos.aulaPassadaTexto]}>
          {aula.materia}
        </Text>
        <Text style={[estilos.aulaDetalhe, passada && estilos.aulaPassadaTexto]}>
          {aula.inicio} - {aula.fim}
        </Text>
        <Text style={[estilos.aulaDetalhe, passada && estilos.aulaPassadaTexto]} numberOfLines={1}>
          {aula.professor}
        </Text>
      </View>
    </View>
  );
}

/* ---------- Tela ---------- */

export default function TelaInicial() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const progresso = (CARGA_CUMPRIDA / CARGA_SEMANAL) * 100;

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
          <Text style={estilos.saudacao}>Olá, {NOME_USUARIO}</Text>

          {/* Aulas do dia */}
          <View style={estilos.aulasContainer}>
            <View style={estilos.aulasAba}>
              <Text style={estilos.aulasAbaTexto}>Aulas do dia</Text>
            </View>
            <View style={[estilos.cartao, estilos.aulasCartao]}>
              <View style={estilos.aulasColuna}>
                {AULAS_ESQUERDA.map((aula) => (
                  <CartaoAula key={aula.id} aula={aula} />
                ))}
              </View>
              <View style={estilos.aulasColuna}>
                {AULAS_DIREITA.map((aula) => (
                  <CartaoAula key={aula.id} aula={aula} />
                ))}
              </View>
            </View>
          </View>

          {/* Registrar imprevisto + carga horária */}
          <View style={estilos.linha}>
            <View style={[estilos.cartao, estilos.cartaoPequeno, estilos.cartaoPequenoEspaco]}>
              <View style={estilos.cartaoTituloLinha}>
                <IconePrancheta width={escala(14)} height={escala(14)} />
                <Text style={estilos.cartaoTitulo}>Registrar Imprevisto</Text>
              </View>
              <View style={estilos.imprevistoCorpo}>
                <View style={estilos.grupoBotoes}>
                  <Pressable
                    style={estilos.botaoChip}
                    onPress={() => router.push({ pathname: "/imprevisto", params: { tipo: "falta" } })}
                  >
                    <Text style={estilos.botaoChipTexto}>Falta</Text>
                  </Pressable>
                  <Pressable
                    style={estilos.botaoChip}
                    onPress={() => router.push({ pathname: "/imprevisto", params: { tipo: "atraso" } })}
                  >
                    <Text style={estilos.botaoChipTexto}>Atraso</Text>
                  </Pressable>
                </View>
                <Pressable>
                  <Text style={estilos.link}>Detalhes</Text>
                </Pressable>
              </View>
            </View>

            <View style={[estilos.cartao, estilos.cartaoPequeno, estilos.cartaoPequenoEspaco]}>
              <View style={estilos.cartaoTituloLinha}>
                <IconeRelogio width={escala(20)} height={escala(20)} />
                <Text style={estilos.cartaoTitulo}>Carga Horária</Text>
              </View>
              <Text style={estilos.cargaHoraria} numberOfLines={1}>
                <Text style={estilos.cargaCumprida}>{CARGA_CUMPRIDA}</Text>
                <Text style={estilos.cargaTotal}> / {CARGA_SEMANAL}h semanais</Text>
              </Text>
              <View style={estilos.progressoFundo}>
                <View style={[estilos.progressoPreenchido, { width: `${progresso}%` }]} />
              </View>
            </View>
          </View>

          {/* Horários livres + quantidade de aulas */}
          <View style={estilos.linha}>
            <View style={[estilos.cartao, estilos.cartaoPequeno, estilos.cartaoTabela]}>
              <Text style={estilos.tabelaTitulo}>Horários Livres</Text>
              <View style={estilos.tabelaRolavel}>
                {/* Dias (ficam parados) */}
                <View>
                  {HORARIOS_LIVRES.map((horario) => (
                    <View key={horario.dia} style={estilos.horarioDia}>
                      <Text style={estilos.diaTexto}>{horario.dia}</Text>
                    </View>
                  ))}
                </View>

                {/* Horários (deslizam para o lado) */}
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={estilos.horariosConteudo}
                >
                  <View style={estilos.horariosColuna}>
                    {HORARIOS_LIVRES.map((horario) => (
                      <View key={horario.dia} style={estilos.horarioLinha}>
                        <View style={estilos.horariosLivres}>
                          {horario.horarios.map((hora, indice) => (
                            <View key={`${hora}-${indice}`} style={estilos.chipHorario}>
                              <Text style={estilos.chipHorarioTexto}>{hora}</Text>
                            </View>
                          ))}
                        </View>
                      </View>
                    ))}
                  </View>
                </ScrollView>
              </View>
            </View>

            <View style={[estilos.cartao, estilos.cartaoPequeno, estilos.cartaoTabela]}>
              <Text style={estilos.tabelaTitulo}>Quantidade de aulas</Text>
              {QUANTIDADE_AULAS.map((quantidade) => (
                <View key={quantidade.dia} style={estilos.tabelaLinha}>
                  <View style={estilos.celulaDia}>
                    <Text style={estilos.diaTexto}>{quantidade.dia}</Text>
                  </View>
                  <View style={estilos.celulaQuantidade}>
                    <Text style={estilos.quantidadeTexto}>{quantidade.total} aulas</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      <BarraInferior ativa="inicio" />
    </View>
  );
}

/* ---------- Estilos ---------- */

const sombraCartao = {
  shadowColor: "#000",
  shadowOffset: { width: 0, height: escala(2) },
  shadowOpacity: 0.28,
  shadowRadius: escala(4),
  elevation: 5,
} as const;

const sombraSuave = {
  shadowColor: "#000",
  shadowOffset: { width: 0, height: escala(1) },
  shadowOpacity: 0.22,
  shadowRadius: escala(1.5),
  elevation: 2,
} as const;

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },

  rolagem: { flex: 1 },
  conteudo: { width: "100%", maxWidth: escala(430), alignSelf: "center", paddingHorizontal: escala(17) },
  saudacao: {
    marginTop: escala(10),
    marginLeft: escala(5),
    fontSize: escala(15),
    fontWeight: "600",
    color: "#111",
  },

  /* ---------- Cards ---------- */
  cartao: {
    backgroundColor: cores.cartao,
    borderRadius: escala(12),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: cores.cartaoBorda,
    ...sombraCartao,
  },

  /* ---------- Aulas do dia ---------- */
  aulasContainer: { marginTop: escala(40) },
  aulasAba: {
    position: "absolute",
    top: -escala(22),
    left: escala(10),
    right: escala(10),
    height: escala(30),
    alignItems: "center",
    backgroundColor: "#9b9b9b",
    borderTopLeftRadius: escala(14),
    borderTopRightRadius: escala(14),
    ...sombraCartao,
  },
  aulasAbaTexto: { marginTop: escala(3), fontSize: escala(8.5), color: "#fff" },
  aulasCartao: {
    flexDirection: "row",
    gap: escala(12),
    paddingHorizontal: escala(11),
    paddingVertical: escala(16),
  },
  aulasColuna: { flex: 1, gap: escala(12) },

  aula: {
    flexDirection: "row",
    gap: escala(7),
    paddingVertical: escala(4),
    paddingHorizontal: escala(5),
    backgroundColor: "#fff",
    borderRadius: escala(3),
    ...sombraSuave,
  },
  aulaPassada: { backgroundColor: "#c6c6c6" },
  aulaBarra: { width: escala(4), borderRadius: escala(1) },
  aulaInfo: { flex: 1 },
  aulaMateria: { fontSize: escala(9.5), color: cores.texto },
  aulaDetalhe: { fontSize: escala(6.5), color: cores.apagado },
  aulaPassadaTexto: { color: "#8d8d8d" },

  /* ---------- Linhas de cards ---------- */
  linha: {
    flexDirection: "row",
    gap: escala(11),
    marginTop: escala(24),
    marginHorizontal: escala(3),
    alignItems: "stretch",
  },
  cartaoPequeno: { flex: 1 },
  cartaoPequenoEspaco: { paddingHorizontal: escala(10), paddingVertical: escala(9), minHeight: escala(90) },

  cartaoTituloLinha: { flexDirection: "row", alignItems: "center", gap: escala(4) },
  cartaoTitulo: { fontSize: escala(8), fontWeight: "600", color: cores.texto },

  /* Registrar imprevisto */
  imprevistoCorpo: { flex: 1, justifyContent: "center", alignItems: "center" },
  grupoBotoes: { flexDirection: "row", gap: escala(8), alignSelf: "stretch" },
  botaoChip: {
    flex: 1,
    height: escala(17),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: escala(2),
    backgroundColor: "#e0e0e0",
    ...sombraSuave,
  },
  botaoChipTexto: { fontSize: escala(7.5), color: "#666" },
  link: {
    marginTop: escala(6),
    textAlign: "center",
    fontSize: escala(6.5),
    color: cores.azul,
    textDecorationLine: "underline",
  },

  /* Carga horária */
  cargaHoraria: { marginTop: escala(2) },
  cargaCumprida: { fontSize: escala(25), fontWeight: "700", color: "#3a3a3a" },
  cargaTotal: { fontSize: escala(7.5), color: "#555" },
  progressoFundo: {
    height: escala(4),
    borderRadius: escala(2),
    backgroundColor: cores.azulFundo,
    overflow: "hidden",
  },
  progressoPreenchido: { height: "100%", borderRadius: escala(2), backgroundColor: cores.azulBarra },

  /* ---------- Tabelas (horários livres / quantidade) ---------- */
  cartaoTabela: { overflow: "hidden" },
  tabelaTitulo: {
    paddingVertical: escala(6),
    textAlign: "center",
    fontSize: escala(8.5),
    fontWeight: "600",
    color: cores.texto,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: cores.linha,
  },
  tabelaLinha: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: escala(27),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: cores.linha,
  },
  celulaDia: {
    alignSelf: "stretch",
    width: escala(30),
    justifyContent: "center",
    paddingLeft: escala(7),
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: cores.linha,
  },
  diaTexto: { fontSize: escala(8), color: "#444" },
  tabelaRolavel: { flexDirection: "row" },
  horarioDia: {
    width: escala(30),
    height: escala(27),
    justifyContent: "center",
    paddingLeft: escala(7),
    borderRightWidth: StyleSheet.hairlineWidth,
    borderRightColor: cores.linha,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: cores.linha,
  },
  horariosConteudo: { flexGrow: 1 },
  horariosColuna: { flexGrow: 1 },
  horarioLinha: {
    height: escala(27),
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: cores.linha,
  },
  horariosLivres: { flexDirection: "row", gap: escala(4), paddingLeft: escala(4), paddingRight: escala(6) },
  chipHorario: {
    paddingVertical: escala(3),
    paddingHorizontal: escala(6),
    borderRadius: escala(2),
    backgroundColor: "#e6e6e6",
    ...sombraSuave,
  },
  chipHorarioTexto: { fontSize: escala(7.5), color: cores.texto },
  celulaQuantidade: { flex: 1, paddingLeft: escala(9) },
  quantidadeTexto: { fontSize: escala(8.5), color: cores.texto },
});
