"use client";

import AppButton from "@/components/ui/AppButton";
import { useAuthStore } from "@/stores/useAuthStore";
import { useUserStore } from "@/stores/useUserStore";
import { useRouter } from "expo-router";
import { Text, View } from "react-native";
import Toast from "react-native-toast-message";

export default function Profile() {
  const router = useRouter();
  const { logout } = useAuthStore();
  const { user } = useUserStore();

  const handleLogout = async () => {
    await logout();
    router.replace("/(auth)/onboarding/signin");
    Toast.show({
      type: "success",
      text1: "Logged out",
    });
  };

  console.log({ user });

  //if (!user) return null;

  return (
    <View className="flex-1 bg-white px-6 pt-6">
      <Text className="text-2xl font-semibold mb-6 text-black">Profile</Text>

      <View className="space-y-3">
        <ProfileItem label="Username" value={user?.username} />
        <ProfileItem label="Mood" value={user?.mode} />
        <ProfileItem label="Comfort level" value={String(user?.comfortLevel)} />
        {user?.bio ? <ProfileItem label="Bio" value={user?.bio} /> : null}
      </View>

      {/* Spacer */}
      <View className="flex-1" />

      <AppButton title="Log out" variant="solid" onPress={handleLogout} />
    </View>
  );
}

function ProfileItem({ label, value }: { label: string; value?: string }) {
  return (
    <View className="mb-3">
      <Text className="text-xs text-gray-500 mb-1">{label}</Text>
      <Text className="text-base text-gray-900">{value}</Text>
    </View>
  );
}
