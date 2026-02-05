import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function CreateRequestCard() {
  return (
    <View className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6">
      <Text className="text-base font-semibold text-gray-900 mb-1">
        Start a conversation
      </Text>

      <Text className="text-sm text-gray-500 mb-4">
        Create a request and get matched with someone feeling the same.
      </Text>

      <Pressable className="bg-indigo-600 rounded-lg py-3" onPress={()=>router.push("/(tabs)/requests/create")}>
        <Text className="text-white text-center font-semibold">
          Create request
        </Text>
      </Pressable>

      <Text className="text-xs text-gray-500 mt-3">
        Requests expire automatically for safety.
      </Text>
    </View>
  );
}
