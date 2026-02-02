import { Feather } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

export default function HomeHeader({
  onProfilePress,
}: {
  onProfilePress: () => void;
}) {
  return (
    <View className="flex-row items-center justify-between mb-6">
      <Text className="text-xl font-semibold">Boredly</Text>

      <Pressable onPress={onProfilePress}>
        <Feather name="user" size={24} color="#111" />
      </Pressable>
    </View>
  );
}
