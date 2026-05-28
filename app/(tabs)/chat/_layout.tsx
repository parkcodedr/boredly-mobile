import { Stack } from "expo-router";

export default function ChatLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerTitle: "Chats",
        }}
      />

      <Stack.Screen
        name="[sessionId]"
        options={{
          headerTitle: "Chat session",
        }}
      />
    </Stack>
  );
}
