"use client";

import AppButton from "@/components/ui/AppButton";
import InputField from "@/components/ui/InputField";
import { useLogin } from "@/hooks/query-client/useLogin";
import { useAuthStore } from "@/stores/useAuthStore";
import { useUserStore } from "@/stores/useUserStore";
import { handleApiError } from "@/utils/handleApiError";
import { getToken } from "@/utils/token";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  View,
} from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import Toast from "react-native-toast-message";
import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
export type LoginFormData = z.infer<typeof loginSchema>;

export default function PasswordLoginScreen() {
  const router = useRouter();
  const { setToken } = useAuthStore();
  const { mutate, isPending } = useLogin();
  const { setUser } = useUserStore();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const [remember, setRemember] = useState(false);

  const onSubmit = (data: LoginFormData) => {
    mutate(data, {
      onSuccess: (response) => {
        const token = response?.token;
        const profile = response?.userProfile;
        setUser(profile);

        if (token?.accessToken) {
          setToken(token);
          router.replace("/home");
        }
        Toast.show({
          type: "success",
          text1: "Login successful",
          text2: "Welcome back to Hustleplus!",
        });
      },
      onError: (error) => {
        handleApiError(error, "Login failed. Try again.");
      },
    });
  };

  useEffect(() => {
    const checkAuth = async () => {
      const token = await getToken();

      if (token?.accessToken) {
        router.replace("/home");
      }
    };
    checkAuth();
  }, []);

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Animated.View
        entering={FadeIn.delay(100).duration(400)}
        className="mt-2 p-6"
      >
        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, value } }) => (
            <InputField
              label="Email"
              icon="email"
              placeholder="Enter Email"
              keyboardType="email-address"
              autoCapitalize="none"
              value={value}
              onChangeText={onChange}
              error={errors.email?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, value } }) => (
            <InputField
              label="Password"
              icon="lock"
              placeholder="Enter Password"
              secureTextEntry
              value={value}
              onChangeText={onChange}
              error={errors.password?.message}
            />
          )}
        />

        <View className="flex-row justify-between items-center my-4">
          <Pressable
            onPress={() => setRemember(!remember)}
            className="flex-row items-center"
          >
            <MaterialCommunityIcons
              name={remember ? "checkbox-marked" : "checkbox-blank-outline"}
              size={20}
              color="#004B23"
            />
            <Text className="ml-2 text-sm text-gray-700">Remember me</Text>
          </Pressable>
          <Pressable onPress={() => router.push("/")}>
            <Text className="text-sm text-[#004B23]">Forgot Password?</Text>
          </Pressable>
        </View>

        <AppButton
          title="Sign in"
          loading={isPending}
          onPress={handleSubmit(onSubmit)}
        />

        <Text className="mt-6 text-center text-sm text-gray-700">
          Don’t have an account?{" "}
          <Text
            className="text-[#004B23] font-semibold"
            onPress={() => router.push("/(auth)/onboarding/signup")}
          >
            Register Now
          </Text>
        </Text>
      </Animated.View>
    </KeyboardAvoidingView>
  );
}
