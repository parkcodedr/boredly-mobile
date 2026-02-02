"use client";

import HomeHeader from "@/components/home/HomeHeader";
import PrimaryActionCard from "@/components/home/PrimaryActionCard";
import SecondaryActions from "@/components/home/SecondaryActions";
import StatusCard from "@/components/home/StatusCard";
import { useRouter } from "expo-router";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-6 pt-4">
        <HomeHeader onProfilePress={() => router.push("/profile")} />

        <StatusCard />

        <PrimaryActionCard onPress={() => router.push("/(tabs)/requests")} />

        <SecondaryActions
          onBrowse={() => router.push("/(tabs)/requests")}
          onChangeMood={() => router.push("/profile")}
        />

        <Text className="text-xs text-gray-400 text-center mt-10">
          Conversations are private, time-bound, and safety-moderated
        </Text>
      </View>
    </SafeAreaView>
  );
}
