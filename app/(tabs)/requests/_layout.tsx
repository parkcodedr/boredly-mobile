import { Feather } from "@expo/vector-icons";
import { router, Stack } from "expo-router";
import { Pressable } from "react-native";

export default function RequestsLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerTitle: "Requests",
        }}
      />
      <Stack.Screen
        name="create"
        options={{
          presentation: "modal",
          headerTitle: "Create request",
          headerLeft: () => (
            <Pressable onPress={() => router.back()} className="p-2">
              <Feather name="x" size={22} color="#111827" />
            </Pressable>
          ),
        }}
      />
    </Stack>
  );
}
