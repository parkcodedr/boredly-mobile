import { Pressable, Text, View } from "react-native";

export default function PrimaryActionCard({
  onPress,
}: {
  onPress: () => void;
}) {
  return (
    <View className="bg-[#4F6EF7] rounded-xl p-5 mb-6">
      <Text className="text-white text-lg font-semibold mb-2">
        Ready to connect?
      </Text>

      <Text className="text-gray-300 text-sm mb-4">
        Start a time-bound conversation with someone who feels the same.
      </Text>

      <Pressable onPress={onPress} className="bg-white rounded-lg py-3">
        <Text className="text-black text-center font-semibold">
          Start a connection
        </Text>
      </Pressable>
    </View>
  );
}
