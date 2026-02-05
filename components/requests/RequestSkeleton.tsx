import { useEffect } from "react";
import { View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

export default function RequestSkeleton() {
  const opacity = useSharedValue(0.4);

  useEffect(() => {
    opacity.value = withRepeat(withTiming(1, { duration: 800 }), -1, true);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={animatedStyle}
      className="mb-4 rounded-xl bg-[#F6F7FB] p-4"
    >
      <View className="h-4 w-24 bg-gray-200 rounded mb-2" />
      <View className="h-3 w-full bg-gray-200 rounded mb-2" />
      <View className="h-3 w-1/2 bg-gray-200 rounded" />
    </Animated.View>
  );
}
