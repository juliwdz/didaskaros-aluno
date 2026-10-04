import {
  Image,
  ImageSourcePropType,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import BarraInferior from "../BarraInferior";
import { cores, escala } from "../tema";

/* ---------- Tipos ---------- */

interface Autor {
  nome: string;
  cargo: string; 
  foto?: ImageSourcePropType; // botar fto depois
}

interface Notificacao {
  id: string;
  data: string;
  titulo: string;
  autor: Autor;
  texto: string;
}

/* ---------- mensagens ---------- */

const NOTIFICACOES: Notificacao[] = [
  {
    id: "1",
    data: "06/08/2026",
    titulo: "Dia letivo cancelado",
    autor: { nome: "Sueli Ribeiro", cargo: "Diretora" },
    texto:
      "Referente a falta de água no ambiente escolar devido as obras da prefeitura, as aulas estão suspensas nos dias 07/08/2026 e 08/08/2026",
  },
  {
    id: "2",
    data: "06/08/2026",
    titulo: "Adiantamento de aula do 3º DS",
    autor: { nome: "Wilson Guerreta", cargo: "Coordenador" },
    texto:
      "Devido a falta de professor na penúltima aula do 3º Desenvolvimento de Sistemas, Márcio Donizetti deve adiantar a aula de física que deveria na última aula.",
  },
];

// cor do cargo 
const CORES_CARGO: Record<string, { fundo: string; texto: string }> = {
  Diretora: { fundo: "#8e97c8", texto: "#ffffff" },
  Diretor: { fundo: "#8e97c8", texto: "#ffffff" },
  Coordenador: { fundo: "#dccfec", texto: "#5f5f6b" },
  Coordenadora: { fundo: "#dccfec", texto: "#5f5f6b" },
  padrao: { fundo: "#d9d9d9", texto: "#555555" },
};

/** "Sueli Ribeiro" */
function iniciais(nome: string) {
  return nome
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0].toUpperCase())
    .join("");
}

/* ---------- Subcomponentes ---------- */

function Avatar({ autor }: { autor: Autor }) {
  if (autor.foto) {
    return <Image source={autor.foto} style={estilos.avatar} />;
  }
  return (
    <View style={[estilos.avatar, estilos.avatarIniciais]}>
      <Text style={estilos.avatarTexto}>{iniciais(autor.nome)}</Text>
    </View>
  );
}

function Etiqueta({ cargo }: { cargo: string }) {
  const cor = CORES_CARGO[cargo] ?? CORES_CARGO.padrao;
  return (
    <View style={[estilos.etiqueta, { backgroundColor: cor.fundo }]}>
      <Text style={[estilos.etiquetaTexto, { color: cor.texto }]}>{cargo}</Text>
    </View>
  );
}

/* ---------- Tela ---------- */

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
              <Pressable
                key={notificacao.id}
                onPress={() => {
                  // TODO: marcar como lida / abrir os detalhes
                }}
                style={({ pressed }) => [estilos.cartao, pressed && estilos.cartaoPressionado]}
              >
                <Text style={estilos.data}>{notificacao.data}</Text>
                <Text style={estilos.titulo}>{notificacao.titulo}</Text>

                <View style={estilos.autorLinha}>
                  <Avatar autor={notificacao.autor} />
                  <Text style={estilos.autorNome}>{notificacao.autor.nome}</Text>
                  <Etiqueta cargo={notificacao.autor.cargo} />
                </View>

                <Text style={estilos.texto}>{notificacao.texto}</Text>
              </Pressable>
            ))
          )}
        </View>
      </ScrollView>

      {/* aba n fica marcada*/}
      <BarraInferior />
    </View>
  );
}

/* ---------- Estilos ---------- */

const TAMANHO_AVATAR = escala(20);

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  rolagem: { flex: 1 },
  conteudo: { width: "100%", maxWidth: escala(430), alignSelf: "center" },

  cartao: {
    marginBottom: escala(6),
    paddingHorizontal: escala(19),
    paddingTop: escala(8),
    paddingBottom: escala(13),
    backgroundColor: "#efefef",
  },
  cartaoPressionado: { backgroundColor: "#e3e3e3" },

  data: { fontSize: escala(7), color: "#9a9a9a" },
  titulo: { marginTop: escala(4), fontSize: escala(11.5), fontWeight: "700", color: "#111" },

  autorLinha: {
    marginTop: escala(9),
    flexDirection: "row",
    alignItems: "center",
    gap: escala(5),
  },
  avatar: { width: TAMANHO_AVATAR, height: TAMANHO_AVATAR, borderRadius: TAMANHO_AVATAR / 2 },
  avatarIniciais: { alignItems: "center", justifyContent: "center", backgroundColor: "#cfd3e6" },
  avatarTexto: { fontSize: escala(7.5), fontWeight: "700", color: "#4a5278" },
  autorNome: { fontSize: escala(10), color: "#444" },

  etiqueta: {
    paddingHorizontal: escala(5),
    paddingVertical: escala(1.5),
    borderRadius: escala(6),
  },
  etiquetaTexto: { fontSize: escala(5) },

  texto: {
    marginTop: escala(6),
    marginLeft: TAMANHO_AVATAR,
    fontSize: escala(8.5),
    lineHeight: escala(12),
    color: "#333",
  },

  vazio: { marginTop: escala(40), textAlign: "center", fontSize: escala(9), color: "#777" },
});
