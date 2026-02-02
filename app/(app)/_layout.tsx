import { useAuthStore } from "@/stores/useAuthStore";
import { Redirect, Slot } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";

export default function AuthRequiredLayout() {
  const token = useAuthStore((state) => state.token);
  const loadToken = useAuthStore((state) => state.loadToken);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const hydrate = async () => {
      await loadToken();
      setChecking(false);
    };
    hydrate();
  }, []);

  if (checking) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#7964FF" />
      </View>
    );
  }

  if (!token?.accessToken) {
    return <Redirect href="/(auth)/onboarding/signin" />;
  }

  return <Slot />;
}
