import { Text, View } from "react-native";

export default function EmptyRequestsState() {
  return (
    <View className="mt-10 items-center">
      <Text className="text-base font-semibold text-gray-900 mb-1">
        No one’s waiting right now
      </Text>

      <Text className="text-sm text-gray-500 text-center">
        Be the first to start a conversation.
      </Text>
    </View>
  );
}
