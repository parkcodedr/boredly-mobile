"use client";

import { useUserStore } from "@/stores/useUserStore";
import { ChatMessage } from "@/types/chat";
import { format } from "date-fns";
import { Text, View } from "react-native";

interface MessageBubbleProps {
  message: ChatMessage;
  currentUserId?: string;
  showHeader?: boolean;
}

export default function MessageBubble({
  message,
  currentUserId,
  showHeader = true,
}: MessageBubbleProps) {
  const { user } = useUserStore();
  const isMe =
    currentUserId === message.senderId || user?.userId === message.senderId;

  return (
    <View className={`mb-1 ${isMe ? "items-end" : "items-start"}`}>
      {/* Sender name - only show for others and when needed */}
      {!isMe && showHeader && message.sender?.profile?.username && (
        <Text className="text-xs font-medium text-gray-600 mb-1 ml-2">
          {message.sender.profile.username}
        </Text>
      )}

      <View
        className={`max-w-[80%] px-4 py-2 ${
          isMe
            ? "bg-[#DCF8C5] rounded-l-lg rounded-tr-lg"
            : "bg-white rounded-r-lg rounded-tl-lg border border-gray-200"
        }`}
        style={{
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.05,
          shadowRadius: 1,
          elevation: 1,
        }}
      >
        <Text
          className={`text-[15px] ${isMe ? "text-gray-900" : "text-gray-900"}`}
        >
          {message.content}
        </Text>

        <View className="flex-row items-center justify-end mt-1">
          <Text
            className={`text-[11px] ${isMe ? "text-gray-600" : "text-gray-500"}`}
          >
            {format(new Date(message.createdAt), "HH:mm")}
          </Text>

          {isMe && <Text className="text-[11px] text-gray-600 ml-1">✓✓</Text>}
        </View>
      </View>
    </View>
  );
}
