import { formatExpires } from "@/lib/utils";
import { BoredRequest } from "@/types/request";
import { Pressable, Text, View } from "react-native";

interface Props {
  request: BoredRequest;
}

export default function RequestItem({ request }: Props) {
  return (
    <View className="mb-4 rounded-xl border border-gray-200 bg-white p-4">
      {/* Header */}
      <View className="flex-row items-center justify-between mb-2">
        <Text className="font-semibold text-gray-900">{request.userId}</Text>

        <View className="rounded-full bg-gray-100 px-3 py-1">
          <Text className="text-xs capitalize text-gray-600">
            {request.intent}
          </Text>
        </View>
      </View>

      {/* Message */}
      {request.message ? (
        <Text className="mb-3 text-sm text-gray-600">{request.message}</Text>
      ) : null}

      {/* Footer */}
      <View className="flex-row items-center justify-between">
        <Text className="text-xs text-gray-500">
          Ends in {formatExpires(request.expiresAt)}
        </Text>

        <Pressable hitSlop={10} className="rounded-lg px-3 py-1">
          <Text className="font-semibold text-indigo-600">Join</Text>
        </Pressable>
      </View>
    </View>
  );
}
