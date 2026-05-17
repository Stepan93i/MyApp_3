import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Профиль" }} />
      <Stack.Screen name="explore" options={{ title: "Галерея" }} />
      <Stack.Screen name="users/index" options={{ title: "Пользователи" }} />
      <Stack.Screen name="users/[id]" options={{ title: "Детали пользователя" }} />
    </Stack>
  );
}