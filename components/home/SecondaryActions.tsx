import { Pressable, Text, View } from "react-native";

export default function SecondaryActions({
  onBrowse,
  onChangeMood,
}: {
  onBrowse: () => void;
  onChangeMood: () => void;
}) {
  return (
    <View className="flex-row gap-4">
      <Pressable
        onPress={onBrowse}
        className="flex-1 border border-gray-200 rounded-lg py-3"
      >
        <Text className="text-center text-gray-700">Browse requests</Text>
      </Pressable>

      <Pressable
        onPress={onChangeMood}
        className="flex-1 border border-gray-200 rounded-lg py-3"
      >
        <Text className="text-center text-gray-700">Change mood</Text>
      </Pressable>
    </View>
  );
}
