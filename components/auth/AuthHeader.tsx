"use client";

import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useRouter } from "expo-router";
import { Image, Pressable, Text } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";

interface AuthHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
}

export default function AuthHeader({
  title,
  subtitle,
  showBack = true,
}: AuthHeaderProps) {
  const router = useRouter();

  return (
    <Animated.View
      entering={FadeInUp.duration(400)}
      className=" p-4 rounded-2xl  justify-end items-center"
    >
      {showBack && (
        <Pressable className="mb-1" onPress={() => router.back()}>
          <MaterialCommunityIcons
            name="keyboard-backspace"
            size={24}
            color="white"
          />
        </Pressable>
      )}
      {/* <Image
      className="mx-auto"
        source={require("../../assets/images/brand-logo-green.png")}
        style={{
          width: 60,
          height: 60,
          resizeMode: "contain",
          marginBottom: 10,
        }}
      /> */}
      <Text className="text-black text-3xl font-bold">{title}</Text>
      {subtitle && <Text className="text-black mt-1 text-center text-base">{subtitle}</Text>}
    </Animated.View>
  );
}
