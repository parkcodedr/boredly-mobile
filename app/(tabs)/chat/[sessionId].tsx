"use client";

import { useLocalSearchParams, useRouter } from "expo-router";
import {
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import ChatHeader from "@/components/chat/ChatHeader";
import ChatSkeleton from "@/components/chat/ChatSkeleton";
import MessageBubble from "@/components/chat/MessageBubble";
import MessageInput from "@/components/chat/MessageInput";

import { useChatMessages, useChatSession } from "@/hooks/query-client/useChat";
import { useChatSocket } from "@/hooks/socket/useChatSocket";
import { useUserStore } from "@/stores/useUserStore";
import { ChatMessage } from "@/types/chat";
import { useCallback, useEffect, useRef, useState } from "react";

export default function ChatScreen() {
  const { user } = useUserStore();
  const { sessionId } = useLocalSearchParams<{ sessionId?: string }>();
  const router = useRouter();
  const flatListRef = useRef<FlatList>(null);
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  const {
    data: session,
    isLoading: sessionLoading,
    isError,
  } = useChatSession(sessionId ?? "");

  const { data: messagesData, isLoading: messagesLoading } = useChatMessages(
    sessionId ?? "",
  );
  const messages = messagesData?.pages.flatMap((page) => page.data) ?? [];

  useChatSocket(sessionId);

  
  useEffect(() => {
    const keyboardWillShow = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow",
      (e) => {
        setKeyboardHeight(e.endCoordinates.height);
       
        setTimeout(() => {
          flatListRef.current?.scrollToOffset({ offset: 0, animated: true });
        }, 100);
      },
    );

    const keyboardWillHide = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide",
      () => {
        setKeyboardHeight(0);
      },
    );

    return () => {
      keyboardWillShow.remove();
      keyboardWillHide.remove();
    };
  }, []);

  const shouldShowHeader = useCallback(
    (message: ChatMessage, index: number) => {
      if (index === messages.length - 1) return true;

      const nextMessage = messages[index + 1];
      const currentSenderId = message.senderId;
      const nextSenderId = nextMessage?.senderId;

      const timeDiff = nextMessage
        ? new Date(nextMessage.createdAt).getTime() -
          new Date(message.createdAt).getTime()
        : 0;

      return currentSenderId !== nextSenderId || timeDiff > 5 * 60 * 1000;
    },
    [messages],
  );

  // Dismiss keyboard when tapping outside
  const dismissKeyboard = () => {
    Keyboard.dismiss();
  };

  if (!sessionId) {
    return null;
  }

  if (sessionLoading) {
    return <ChatSkeleton />;
  }

  if (!user) return null;

  if (!session || isError) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-white px-6">
        <Text className="text-gray-700 text-sm mb-2">
          This chat session is no longer available
        </Text>

        <Text
          onPress={() => router.replace("/chat")}
          className="text-indigo-600 font-semibold"
        >
          Go back
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#E5DDD5]">
      <ChatHeader session={session} currentUserId={user.userId} />

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
          <View className="flex-1">
            <FlatList
              ref={flatListRef}
              data={messages}
              keyExtractor={(item) => `${item.id}-${user.userId}`}
              renderItem={({ item, index }) => (
                <MessageBubble
                  message={item}
                  currentUserId={user.userId}
                  showHeader={shouldShowHeader(item, index)}
                />
              )}
              inverted
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{
                paddingHorizontal: 12,
                paddingVertical: 16,
                paddingBottom: keyboardHeight > 0 ? 20 : 16,
              }}
              ListEmptyComponent={
                !messagesLoading ? (
                  <View className="flex-1 items-center justify-center">
                    <View className="bg-white/80 px-6 py-3 rounded-full">
                      <Text className="text-sm text-gray-600">Say hi! 👋</Text>
                    </View>
                  </View>
                ) : null
              }
              style={{ backgroundColor: "#E5DDD5" }}
              // Maintain visible content position when keyboard appears
              maintainVisibleContentPosition={{
                minIndexForVisible: 0,
              }}
            />
          </View>
        </TouchableWithoutFeedback>

        {session?.isActive ? (
          <MessageInput sessionId={sessionId} />
        ) : (
          <View className="p-4 border-t border-gray-200 bg-white">
            <Text className="text-center text-sm text-gray-500">
              This session has ended
            </Text>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
