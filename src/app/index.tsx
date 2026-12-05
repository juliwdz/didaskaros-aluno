import { useRouter } from "expo-router";
import { ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import BarraInferior from "../BarraInferior";
import Cabecalho from "../Cabecalho";
import CartaoNotificacao from "../CartaoNotificacao";
import { ALUNO, NOTIFICACOES } from "../dadosAluno";
import { cores, escala } from "../tema";



interface Aula {
  id: string;
  materia: string;
  inicio: string;
  fim: string;
  professor: string;
  cor: string;
  passada?: boolean;
}



const AULAS_ESQUERDA: Aula[] = [
  { id: "1", materia: "Física", inicio: "7:30", fim: "8:20", professor: "Prof. Márcio Donizetti", cor: cores.vermelho, passada: true },
  { id: "2", materia: "Português", inicio: "8:20", fim: "9:10", professor: "Prof. Gisele", cor: cores.vermelho },
  { id: "3", materia: "APS", inicio: "9:10", fim: "10:00", professor: "Prof. Paulo R. Neves", cor: cores.ciano },
  { id: "4", materia: "APS", inicio: "10:20", fim: "11:10", professor: "Prof. Paulo R. Neves", cor: cores.ciano },
];

const AULAS_DIREITA: Aula[] = [
  { id: "5", materia: "Português", inicio: "11:10", fim: "12:00", professor: "Prof. Gisele", cor: cores.vermelho },
  { id: "6", materia: "Português", inicio: "12:00", fim: "12:50", professor: "Prof. Gisele", cor: cores.vermelho },
  { id: "7", materia: "PW III", inicio: "13:50", fim: "14:40", professor: "Prof. Fábio Claret", cor: cores.ciano },
  { id: "8", materia: "PW III", inicio: "14:40", fim: "15:30", professor: "Prof. Fábio Claret", cor: cores.ciano },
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

export default function InicioAluno() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const ultimaNotificacao = NOTIFICACOES[0];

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
          <Text style={estilos.saudacao}>Olá, {ALUNO.nome}</Text>
          <Text style={estilos.turma}>{ALUNO.turma}</Text>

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

          {/* Últimas notificações */}
          <Text style={estilos.secaoTitulo}>Últimas Notificações</Text>
          {ultimaNotificacao && (
            <View style={estilos.notificacaoSangrada}>
              <CartaoNotificacao
                notificacao={ultimaNotificacao}
                resumido
                aoTocar={() => router.push("/notificacoes")}
              />
            </View>
          )}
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
  conteudo: {
    width: "100%",
    maxWidth: escala(430),
    alignSelf: "center",
    paddingHorizontal: escala(17),
  },

  saudacao: {
    marginTop: escala(20),
    marginLeft: escala(5),
    fontSize: escala(16.5),
    fontWeight: "700",
    color: "#111",
  },
  turma: { marginLeft: escala(5), marginTop: escala(2), fontSize: escala(7.5), color: "#666" },

  cartao: {
    backgroundColor: cores.cartao,
    borderRadius: escala(12),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: cores.cartaoBorda,
    ...sombraCartao,
  },

  /* ---------- Aulas do dia ---------- */
  aulasContainer: { marginTop: escala(36) },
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

  /* ---------- Últimas notificações ---------- */
  secaoTitulo: {
    marginTop: escala(22),
    marginLeft: escala(5),
    fontSize: escala(15),
    fontWeight: "700",
    color: "#111",
  },
  // O aviso ocupa a largura toda da tela (anula o espaço lateral do conteúdo)
  notificacaoSangrada: { marginTop: escala(10), marginHorizontal: -escala(17) },
});
