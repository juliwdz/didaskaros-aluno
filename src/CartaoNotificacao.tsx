import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import type { Autor, Notificacao } from "./dadosAluno";
import { escala } from "./tema";


const CORES_CARGO: Record<string, { fundo: string; texto: string }> = {
  Diretora: { fundo: "#8e97c8", texto: "#ffffff" },
  Diretor: { fundo: "#8e97c8", texto: "#ffffff" },
  Coordenador: { fundo: "#dccfec", texto: "#5f5f6b" },
  Coordenadora: { fundo: "#dccfec", texto: "#5f5f6b" },
  padrao: { fundo: "#d9d9d9", texto: "#555555" },
};


function iniciais(nome: string) {
  return nome
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0].toUpperCase())
    .join("");
}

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


export default function CartaoNotificacao({
  notificacao,
  resumido = false,
  aoTocar,
}: {
  notificacao: Notificacao;
  resumido?: boolean;
  aoTocar?: () => void;
}) {
  return (
    <Pressable
      onPress={aoTocar}
      style={({ pressed }) => [estilos.cartao, pressed && estilos.cartaoPressionado]}
    >
      <Text style={estilos.data}>{notificacao.data}</Text>
      <Text style={estilos.titulo}>{notificacao.titulo}</Text>

      <View style={estilos.autorLinha}>
        <Avatar autor={notificacao.autor} />
        <Text style={estilos.autorNome}>{notificacao.autor.nome}</Text>
        <Etiqueta cargo={notificacao.autor.cargo} />
      </View>

      <Text style={estilos.texto} numberOfLines={resumido ? 1 : undefined}>
        {notificacao.texto}
      </Text>
    </Pressable>
  );
}

const TAMANHO_AVATAR = escala(20);

const estilos = StyleSheet.create({
  cartao: {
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
});
