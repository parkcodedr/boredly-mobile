import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

interface ScreenHeaderProps {
  title: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
}

export default function ScreenHeader({
  title,
  showBackButton = true,
  onBackPress,
}: ScreenHeaderProps) {
  const router = useRouter();

  const handleBack = () => {
    if (onBackPress) return onBackPress();
    router.back();
  };

  return (
    <View className="px-4 pt-4 flex-row items-center gap-x-3 ">
      {showBackButton && (
        <Pressable onPress={handleBack}>
          <Feather name="chevron-left" size={24} color="#000" />
        </Pressable>
      )}
      <Text className="text-lg font-semibold flex-1">{title}</Text>
    </View>
  );
}
