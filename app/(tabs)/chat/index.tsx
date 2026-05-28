"use client";

import { useMyActiveChatSession } from "@/hooks/query-client/useChat";
import { Redirect } from "expo-router";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ChatIndex() {
  const { data, isLoading } = useMyActiveChatSession();

  if (isLoading) return null;

  console.log({ data });

  if (data?.hasActiveSession && data.session?.id) {
    return (
      <Redirect
        href={{
          pathname: "/chat/[sessionId]",
          params: { sessionId: data.session.id },
        }}
      />
    );
  }

  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-white px-6">
      <View className="flex-1 items-center justify-center">
        <Text className="text-gray-500 text-sm">No active chat session</Text>
      </View>
    </SafeAreaView>
  );
}
