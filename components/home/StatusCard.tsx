import { useUserStore } from "@/stores/useUserStore";
import { Text, View } from "react-native";

export default function StatusCard() {
  const user = useUserStore((s) => s.user);

  return (
    <View className="bg-[#FFF4EC] border border-gray-200 rounded-xl p-4 mb-6">
      <Text className="text-sm text-gray-500">You are</Text>
      <Text className="text-lg font-semibold mt-1">
        {user?.username ?? "Anonymous"}
      </Text>

      <View className="mt-2 self-start bg-black px-3 py-1 rounded-full">
        <Text className="text-white text-xs capitalize">
          {user?.mode ?? "relaxed"}
        </Text>
      </View>
    </View>
  );
}
