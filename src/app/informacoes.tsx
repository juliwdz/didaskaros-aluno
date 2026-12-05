import { useRouter } from "expo-router";
import { useState } from "react";
import { Image, Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Circle, ClipPath, Defs, Ellipse, G } from "react-native-svg";
import BarraInferior from "../BarraInferior";
import CabecalhoVoltar from "../CabecalhoVoltar";
import { ALUNO } from "../dadosAluno";
import { escala } from "../tema";

const MATERIAS_VISIVEIS = 2; // quantas aparecem antes de tocar em "Ver mais"
const TAMANHO_AVATAR = escala(99);



function AvatarPadrao({ tamanho }: { tamanho: number }) {
  return (
    <Svg width={tamanho} height={tamanho} viewBox="0 0 100 100">
      <Defs>
        <ClipPath id="recorteAvatar">
          <Circle cx="50" cy="50" r="50" />
        </ClipPath>
      </Defs>
      <Circle cx="50" cy="50" r="50" fill="#b4b7b9" />
      <G clipPath="url(#recorteAvatar)">
        <Circle cx="50" cy="40" r="17" fill="#eeeeee" />
        <Ellipse cx="50" cy="96" rx="34" ry="27" fill="#eeeeee" />
      </G>
    </Svg>
  );
}

/* ---------- Tela ---------- */

export default function Informacoes() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [verTodas, setVerTodas] = useState(false);

  const materiasMostradas = verTodas ? ALUNO.materias : ALUNO.materias.slice(0, MATERIAS_VISIVEIS);
  const temMais = ALUNO.materias.length > MATERIAS_VISIVEIS;

  return (
    <View style={estilos.tela}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

      <CabecalhoVoltar transparente />

      <ScrollView
        style={estilos.rolagem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: escala(24),
          paddingLeft: insets.left,
          paddingRight: insets.right,
        }}
      >
        <View style={estilos.conteudo}>
          {/* Foto e nome */}
          <View style={estilos.avatar}>
            {ALUNO.foto ? (
              <Image source={ALUNO.foto} style={estilos.avatarFoto} />
            ) : (
              <AvatarPadrao tamanho={TAMANHO_AVATAR} />
            )}
          </View>
          <Text style={estilos.nome}>{ALUNO.nome}</Text>

          {/* E-mail */}
          <Text style={[estilos.rotulo, estilos.rotuloPrimeiro]}>E-mail</Text>
          <View style={estilos.campo}>
            <Text style={estilos.campoTexto} numberOfLines={1}>
              {ALUNO.email}
            </Text>
          </View>

          {/* Instituição */}
          <Text style={estilos.rotulo}>Instituição matriculada</Text>
          <View style={estilos.campo}>
            <View style={estilos.chip}>
              <Text style={estilos.chipTexto}>{ALUNO.instituicao}</Text>
            </View>
          </View>

          {/* RM + código da escola */}
          <View style={estilos.linhaDupla}>
            <View>
              <Text style={estilos.rotulo}>RM</Text>
              <View style={estilos.caixaPequena}>
                <Text style={estilos.caixaPequenaTexto}>{ALUNO.rm}</Text>
              </View>
            </View>
            <View>
              <Text style={estilos.rotulo}>Código escola</Text>
              <View style={estilos.caixaPequena}>
                <Text style={estilos.caixaPequenaTexto}>{ALUNO.codigoEscola}</Text>
              </View>
            </View>
            <Pressable
              hitSlop={8}
              onPress={() => {
                // TODO: abrir o fluxo para entrar com outra instituição
              }}
            >
              <Text style={estilos.link}>Entrar com outra instituição</Text>
            </Pressable>
          </View>

          {/* Matérias */}
          <Text style={estilos.rotulo}>Matérias no currículo acadêmico atual</Text>
          <View style={[estilos.campo, estilos.campoMaterias]}>
            <View style={[estilos.chips, verTodas && estilos.chipsQuebrando]}>
              {materiasMostradas.map((materia) => (
                <View key={materia} style={estilos.chip}>
                  <Text style={estilos.chipTexto} numberOfLines={1}>
                    {materia}
                  </Text>
                </View>
              ))}
            </View>
            {temMais && (
              <Pressable hitSlop={8} onPress={() => setVerTodas(!verTodas)}>
                <Text style={estilos.link}>{verTodas ? "Ver menos" : "Ver mais"}</Text>
              </Pressable>
            )}
          </View>

          {/* Grades e horas semanais */}
          <View style={estilos.linhaDupla}>
            <View>
              <Text style={estilos.rotulo}>Grades Horárias Disponíveis</Text>
              <View style={estilos.linhaCaixaLink}>
                <View style={estilos.caixaPequena}>
                  <Text style={estilos.caixaPequenaTexto}>{ALUNO.gradesDisponiveis ? "Sim" : "Não"}</Text>
                </View>
                <Pressable hitSlop={8} onPress={() => router.push("/grade")}>
                  <Text style={estilos.link}>Visualizar Grades Horárias</Text>
                </Pressable>
              </View>
            </View>
            <View>
              <Text style={estilos.rotulo}>Horas semanais</Text>
              <View style={estilos.caixaPequena}>
                <Text style={estilos.caixaPequenaTexto}>{ALUNO.horasSemanais}</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      <BarraInferior />
    </View>
  );
}

/* ---------- Estilos ---------- */

const COR_CAMPO = "#d9d9d9";

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: "#eeeeee" },
  rolagem: { flex: 1 },
  conteudo: {
    width: "100%",
    maxWidth: escala(430),
    alignSelf: "center",
    paddingHorizontal: escala(19),
  },

  avatar: {
    alignSelf: "center",
    width: TAMANHO_AVATAR,
    height: TAMANHO_AVATAR,
    borderRadius: TAMANHO_AVATAR / 2,
    overflow: "hidden",
  },
  avatarFoto: { width: "100%", height: "100%" },
  nome: {
    marginTop: escala(14),
    textAlign: "center",
    fontSize: escala(11),
    fontWeight: "700",
    color: "#111",
  },

  rotulo: { marginTop: escala(14), marginBottom: escala(3), fontSize: escala(6.5), color: "#555" },
  rotuloPrimeiro: { marginTop: escala(24) },

  campo: {
    minHeight: escala(26),
    justifyContent: "center",
    paddingHorizontal: escala(8),
    paddingVertical: escala(4),
    borderRadius: escala(2),
    backgroundColor: COR_CAMPO,
  },
  campoTexto: { fontSize: escala(7.2), color: "#8a8a8a" },
  campoMaterias: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: escala(8) },

  chips: { flex: 1, flexDirection: "row", gap: escala(4) },
  chipsQuebrando: { flexWrap: "wrap" },
  chip: {
    flexShrink: 1,
    paddingHorizontal: escala(5),
    paddingVertical: escala(2.5),
    borderRadius: escala(2),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#aaaaaa",
    backgroundColor: "#e8e8e8",
  },
  chipTexto: { fontSize: escala(6.2), color: "#777" },

  linhaDupla: { flexDirection: "row", flexWrap: "wrap", alignItems: "flex-end", gap: escala(16) },
  caixaPequena: {
    minWidth: escala(53),
    height: escala(28),
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: escala(8),
    borderRadius: escala(2),
    backgroundColor: COR_CAMPO,
  },
  caixaPequenaTexto: { fontSize: escala(8.6), color: "#8a8a8a" },
  linhaCaixaLink: { flexDirection: "row", alignItems: "flex-end", gap: escala(4) },

  link: {
    paddingBottom: escala(1),
    fontSize: escala(6),
    color: "#2f4fd0",
    textDecorationLine: "underline",
  },
});
