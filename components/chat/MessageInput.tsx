import AppButton from "@/components/ui/AppButton";
import { ChatEvents } from "@/constants/chat";
import { useChatSocket } from "@/hooks/socket/useChatSocket";
import { useState } from "react";
import { Keyboard, TextInput, View } from "react-native";

export default function MessageInput({ sessionId }: { sessionId: string }) {
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const { socket } = useChatSocket(sessionId);

  const send = () => {
    if (!text.trim() || !socket) return;

    setSending(true);
    socket.emit(ChatEvents.MESSAGE, { sessionId, content: text });
    setText("");
    setSending(false);

    // Dismiss keyboard on send (optional)
    Keyboard.dismiss();
  };

  return (
    <View className="flex-row items-center gap-2 p-3">
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Type a message"
        className="flex-1 rounded-xl border border-gray-300 px-4 py-3 bg-white h-16"
        multiline
        maxLength={500}
        blurOnSubmit={false}
        returnKeyType="send"
        onSubmitEditing={send}
      />
      <AppButton
        title="Send"
        size="sm"
        loading={sending}
        onPress={send}
        disabled={!text.trim()}
      />
    </View>
  );
}
