import { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import BarraInferior from "../BarraInferior";
import CabecalhoVoltar from "../CabecalhoVoltar";
import { DISPOSITIVOS } from "../dadosAluno";
import { cores, escala } from "../tema";

const TAMANHO_MINIMO_SENHA = 8;

export default function Seguranca() {
  const insets = useSafeAreaInsets();

  /* Alterar senha */
  const [senhaAtual, setSenhaAtual] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [confirmacao, setConfirmacao] = useState("");

  const senhaCurta = novaSenha.length > 0 && novaSenha.length < TAMANHO_MINIMO_SENHA;
  const senhasDiferentes = confirmacao.length > 0 && novaSenha !== confirmacao;
  const podeSalvar =
    senhaAtual.length > 0 && novaSenha.length >= TAMANHO_MINIMO_SENHA && novaSenha === confirmacao;

  function descartar() {
    setSenhaAtual("");
    setNovaSenha("");
    setConfirmacao("");
  }

  function salvar() {
    if (!podeSalvar) return;
    // TODO: enviar a troca de senha para a API do back-end
    Alert.alert("Senha alterada", "Sua senha foi alterada com sucesso.");
    descartar();
  }

  /* Dispositivos conectados */
  const [dispositivos, setDispositivos] = useState(DISPOSITIVOS);
  const outros = dispositivos.filter((dispositivo) => !dispositivo.atual);

  function sairDosOutros() {
    Alert.alert(
      "Sair dos outros dispositivos",
      `A sessão será encerrada em ${outros.length} ${outros.length === 1 ? "dispositivo" : "dispositivos"}. Deseja continuar?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Sair deles",
          style: "destructive",
          onPress: () => {
            // TODO: encerrar as outras sessões na API do back-end
            setDispositivos((atuais) => atuais.filter((dispositivo) => dispositivo.atual));
          },
        },
      ]
    );
  }

  return (
    <View style={estilos.tela}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

      <CabecalhoVoltar titulo="Segurança" />

      <ScrollView
        style={estilos.rolagem}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
        contentContainerStyle={{
          paddingBottom: escala(24),
          paddingLeft: insets.left,
          paddingRight: insets.right,
        }}
      >
        <View style={estilos.conteudo}>
          {/* Alterar senha */}
          <Text style={estilos.secaoTitulo}>Alterar senha</Text>
          <View style={estilos.caixa}>
            <TextInput
              style={estilos.campo}
              placeholder="Senha atual"
              placeholderTextColor="#9a9a9a"
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              value={senhaAtual}
              onChangeText={setSenhaAtual}
            />
            <TextInput
              style={estilos.campo}
              placeholder="Nova senha"
              placeholderTextColor="#9a9a9a"
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              value={novaSenha}
              onChangeText={setNovaSenha}
            />
            <TextInput
              style={estilos.campo}
              placeholder="Confirmar nova senha"
              placeholderTextColor="#9a9a9a"
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              value={confirmacao}
              onChangeText={setConfirmacao}
            />

            {senhaCurta && (
              <Text style={estilos.erro}>
                A nova senha precisa ter pelo menos {TAMANHO_MINIMO_SENHA} caracteres.
              </Text>
            )}
            {senhasDiferentes && <Text style={estilos.erro}>As senhas não coincidem.</Text>}

            <View style={estilos.botoesLinha}>
              <Pressable
                onPress={descartar}
                style={({ pressed }) => [estilos.botaoDescartar, pressed && estilos.botaoPressionado]}
              >
                <Text style={estilos.botaoDescartarTexto}>Descartar alterações</Text>
              </Pressable>
              <Pressable
                onPress={salvar}
                disabled={!podeSalvar}
                style={({ pressed }) => [
                  estilos.botaoSalvar,
                  podeSalvar && estilos.botaoSalvarAtivo,
                  pressed && estilos.botaoPressionado,
                ]}
              >
                <Text style={[estilos.botaoSalvarTexto, podeSalvar && estilos.botaoSalvarTextoAtivo]}>
                  Salvar alterações
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Dispositivos conectados */}
          <Text style={[estilos.secaoTitulo, estilos.secaoEspaco]}>
            Gerenciar dispositivos conectados
          </Text>
          <View style={estilos.caixa}>
            <Text style={estilos.dispositivosTitulo}>
              {dispositivos.length} {dispositivos.length === 1 ? "dispositivo conectado" : "dispositivos conectados"}
            </Text>
            <Text style={estilos.dispositivosLista}>
              {dispositivos.map((dispositivo) => dispositivo.nome).join("; ")}.
            </Text>

            {outros.length > 0 && (
              <View style={estilos.botoesLinha}>
                <Pressable
                  onPress={sairDosOutros}
                  style={({ pressed }) => [estilos.botaoDescartar, pressed && estilos.botaoPressionado]}
                >
                  <Text style={estilos.botaoDescartarTexto}>Sair dos outros dispositivos</Text>
                </Pressable>
              </View>
            )}
          </View>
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

  secaoTitulo: {
    marginTop: escala(24),
    marginBottom: escala(8),
    marginLeft: escala(8),
    fontSize: escala(6.5),
    color: "#4a4a4a",
  },
  secaoEspaco: { marginTop: escala(26) },

  caixa: {
    paddingHorizontal: escala(12),
    paddingVertical: escala(12),
    backgroundColor: "#efefef",
  },

  campo: {
    height: escala(26),
    marginBottom: escala(8),
    paddingHorizontal: escala(10),
    paddingVertical: 0,
    borderRadius: escala(6),
    borderWidth: 1,
    borderColor: "#bdbdbd",
    backgroundColor: "#f4f4f4",
    fontSize: escala(7.5),
    color: "#222",
  },
  erro: { marginBottom: escala(6), marginLeft: escala(2), fontSize: escala(6.2), color: "#d03a40" },

  botoesLinha: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: escala(8),
    marginTop: escala(4),
  },
  botaoPressionado: { opacity: 0.7 },

  botaoDescartar: {
    height: escala(14),
    paddingHorizontal: escala(10),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: escala(7),
    borderWidth: 1,
    borderColor: "#e5565c",
    backgroundColor: "#f6f6f6",
  },
  botaoDescartarTexto: { fontSize: escala(5.8), color: "#d94048" },

  // Sem preencher tudo certo, o "Salvar" fica clarinho (como no protótipo)
  botaoSalvar: {
    height: escala(14),
    paddingHorizontal: escala(10),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: escala(7),
    borderWidth: 1,
    borderColor: "#a6d6a6",
    backgroundColor: "#c9e8c9",
  },
  botaoSalvarAtivo: { borderColor: "#5cb84d", backgroundColor: "#8fd48a" },
  botaoSalvarTexto: { fontSize: escala(5.8), color: "#5d9a5d" },
  botaoSalvarTextoAtivo: { color: "#17521b", fontWeight: "600" },

  dispositivosTitulo: { fontSize: escala(9.5), fontWeight: "700", color: "#111" },
  dispositivosLista: { marginTop: escala(3), marginBottom: escala(6), fontSize: escala(5.8), color: "#333" },
});
