import { Stack } from "expo-router";

export default function LayoutRaiz() {
  return (
    <Stack screenOptions={{ headerShown: false, animation: "none" }}>
      <Stack.Screen
        name="imprevisto"
        options={{ presentation: "transparentModal", animation: "fade" }}
      />
      <Stack.Screen name="notificacoes" options={{ animation: "slide_from_right" }} />
    </Stack>
  );
}
