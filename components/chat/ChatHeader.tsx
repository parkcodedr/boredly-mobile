"use client";

import { ChatSession } from "@/types/chat";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

interface Props {
  session: ChatSession;
  currentUserId: string;
}

export default function ChatHeader({ session, currentUserId }: Props) {
  const router = useRouter();

  const otherParticipant = session.participants.find(
  (p) => p.user.profile.userId !== currentUserId,
);


  return (
    <View className="flex-row items-center justify-between px-4 py-3 border-b border-gray-200 bg-white">
      {/* LEFT */}
      <View>
        <Text className="text-sm font-semibold text-gray-900">
          {otherParticipant?.user.profile.username ?? "Chat"}
        </Text>

        {/* <Text className="text-xs text-gray-500 capitalize">
          {session.request.intent}
        </Text> */}
      </View>

      {/* RIGHT */}
      <Pressable
        onPress={() => router.back()}
        className="p-2 rounded-full bg-gray-100"
        hitSlop={8}
      >
        <Feather name="x" size={18} color="#374151" />
      </Pressable>
    </View>
  );
}
