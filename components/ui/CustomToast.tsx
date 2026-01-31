import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, View } from "react-native";
import Animated, { FadeInUp, FadeOutUp } from "react-native-reanimated";
import { BaseToastProps } from "react-native-toast-message";

type ToastType = "error" | "success";

interface CustomToastProps extends BaseToastProps {
  type?: ToastType;
}

const getToastColors = (type?: ToastType) => {
  switch (type) {
    case "success":
      return {
        bg: "bg-green-50",
        border: "border-green-500",
        icon: <Ionicons name="checkmark-circle" size={22} color="#16A34A" />,
        text1: "text-green-700",
        text2: "text-green-600",
      };
    case "error":
    default:
      return {
        bg: "bg-red-50",
        border: "border-red-500",
        icon: <Ionicons name="close-circle" size={22} color="#DC2626" />,
        text1: "text-red-700",
        text2: "text-red-600",
      };
  }
};

export const CustomToast = ({ text1, text2, type }: CustomToastProps) => {
  const {
    bg,
    border,
    icon,
    text1: text1Color,
    text2: text2Color,
  } = getToastColors(type);

  return (
    <Animated.View
      entering={FadeInUp.duration(250)}
      exiting={FadeOutUp.duration(250)}
      className={`w-[90%] mx-auto my-2 px-4 py-3 rounded-xl flex-row items-start shadow-md border-l-4 ${bg} ${border}`}
    >
      <View className="mt-0.5 mr-2">{icon}</View>
      <View className="flex-1">
        {text1 ? (
          <Text className={`font-semibold text-base ${text1Color}`}>
            {text1}
          </Text>
        ) : null}
        {text2 ? (
          <Text className={`text-sm mt-1 ${text2Color}`}>{text2}</Text>
        ) : null}
      </View>
    </Animated.View>
  );
};
