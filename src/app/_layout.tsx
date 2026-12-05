import { Stack } from "expo-router";
import { ProvedorPreferencias } from "../preferencias";

export default function LayoutRaiz() {
  return (
    <ProvedorPreferencias>
      <Stack screenOptions={{ headerShown: false, animation: "none" }}>
        {/* tllas que "entram" por cima, com a seta de voltar */}
        <Stack.Screen name="notificacoes" options={{ animation: "slide_from_right" }} />
        <Stack.Screen name="informacoes" options={{ animation: "slide_from_right" }} />
        <Stack.Screen name="seguranca" options={{ animation: "slide_from_right" }} />
        <Stack.Screen name="config-notificacoes" options={{ animation: "slide_from_right" }} />
        <Stack.Screen name="idioma" options={{ animation: "slide_from_right" }} />
        <Stack.Screen name="ajuda" options={{ animation: "slide_from_right" }} />
      </Stack>
    </ProvedorPreferencias>
  );
}
