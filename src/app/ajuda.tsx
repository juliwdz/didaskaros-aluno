import { useState } from "react";
import { Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import BarraInferior from "../BarraInferior";
import CabecalhoVoltar from "../CabecalhoVoltar";
import { cores, escala } from "../tema";



interface Pergunta {
  id: string;
  pergunta: string;
  resposta: string;
}

const PERGUNTAS: Pergunta[] = [
  {
    id: "senha",
    pergunta: "Como posso alterar minha senha?",
    resposta: "Vá em Configurações > Segurança e preencha os campos de “Alterar senha”.",
  },
  {
    id: "grade",
    pergunta: "Como posso visualizar minha grades horárias?",
    resposta: "Toque no ícone de calendário, no menu de baixo, para abrir a Grade Horária.",
  },
  {
    id: "notificacoes",
    pergunta: "Como faço para ativar as notificações?",
    resposta: "Vá em Configurações > Notificações e ligue a opção “Permitir notificações”.",
  },
  {
    id: "docx",
    pergunta: "É possível exportar em docx?",
    resposta: "No momento a Grade Horária pode ser exportada em PDF ou Excel.",
  },
  {
    id: "imprevistos",
    pergunta: "Aviso prévio de imprevistos: Como fico sabendo/como reporto?",
    resposta:
      "Os avisos de faltas e atrasos chegam pelas Notificações (ícone do sino). Para reportar um imprevisto, fale com a coordenação.",
  },
  {
    id: "sair",
    pergunta: "Como saio da conta?",
    resposta: "Vá em Configurações e toque no botão “Sair”, no fim da lista.",
  },
];

export default function Ajuda() {
  const insets = useSafeAreaInsets();
  const [aberta, setAberta] = useState<string | null>(null);

  return (
    <View style={estilos.tela}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

      <CabecalhoVoltar titulo="Central de Ajuda" />

      <ScrollView
        style={estilos.rolagem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: escala(24),
          paddingLeft: insets.left,
          paddingRight: insets.right,
        }}
      >
        {/* Faixa clara com a pergunta de boas-vindas */}
        <View style={estilos.faixaClara}>
          <Text style={estilos.boasVindas}>Como podemos ajudar?</Text>
        </View>

        <View style={estilos.conteudo}>
          <View style={estilos.caixa}>
            <View style={estilos.caixaTitulo}>
              <Text style={estilos.caixaTituloTexto}>Perguntas frequentes</Text>
            </View>

            {PERGUNTAS.map((item, indice) => {
              const expandida = aberta === item.id;
              return (
                <Pressable
                  key={item.id}
                  onPress={() => setAberta(expandida ? null : item.id)}
                  accessibilityState={{ expanded: expandida }}
                  style={({ pressed }) => [
                    estilos.pergunta,
                    indice < PERGUNTAS.length - 1 && estilos.perguntaDivisor,
                    pressed && estilos.perguntaPressionada,
                  ]}
                >
                  <Text style={estilos.perguntaTexto}>{item.pergunta}</Text>
                  {expandida && <Text style={estilos.respostaTexto}>{item.resposta}</Text>}
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>

      <BarraInferior />
    </View>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo },
  rolagem: { flex: 1 },

  faixaClara: { backgroundColor: "#f6f6f6", paddingTop: escala(8), paddingBottom: escala(20) },
  boasVindas: { textAlign: "center", fontSize: escala(15), color: "#222" },

  conteudo: {
    width: "100%",
    maxWidth: escala(430),
    alignSelf: "center",
    paddingHorizontal: escala(13),
    marginTop: escala(16),
  },
  caixa: {
    borderRadius: escala(9),
    overflow: "hidden",
    backgroundColor: "#efefef",
  },
  caixaTitulo: {
    paddingHorizontal: escala(12),
    paddingVertical: escala(10),
    backgroundColor: "#b5d0ee",
  },
  caixaTituloTexto: { fontSize: escala(8), fontWeight: "600", color: "#111" },

  pergunta: { paddingHorizontal: escala(12), paddingVertical: escala(11) },
  perguntaDivisor: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: "#d8d8d8" },
  perguntaPressionada: { backgroundColor: "#e6e6e6" },
  perguntaTexto: { fontSize: escala(7.5), color: "#1c1c1c" },
  respostaTexto: { marginTop: escala(5), fontSize: escala(7), lineHeight: escala(10), color: "#555" },
});
