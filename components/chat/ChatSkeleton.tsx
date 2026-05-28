"use client";

import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function Bubble({ align }: { align: "left" | "right" }) {
  return (
    <View
      className={`mb-3 max-w-[70%] rounded-xl px-4 py-3 ${
        align === "left" ? "self-start bg-gray-200" : "self-end bg-gray-300"
      }`}
    >
      <View className="h-3 w-32 bg-gray-300 rounded mb-2" />
      <View className="h-3 w-24 bg-gray-300 rounded" />
    </View>
  );
}

export default function ChatSkeleton() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header skeleton */}
      <View className="px-4 py-3 border-b border-gray-200">
        <View className="h-4 w-32 bg-gray-200 rounded mb-1" />
        <View className="h-3 w-20 bg-gray-200 rounded" />
      </View>

      {/* Messages skeleton */}
      <View className="flex-1 px-4 pt-4">
        <Bubble align="left" />
        <Bubble align="right" />
        <Bubble align="left" />
        <Bubble align="right" />
      </View>

      {/* Input skeleton */}
      <View className="px-4 py-3 border-t border-gray-200">
        <View className="h-10 rounded-xl bg-gray-200" />
      </View>
    </SafeAreaView>
  );
}
