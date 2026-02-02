"use client";

import AuthHeader from "@/components/auth/AuthHeader";
import AppButton from "@/components/ui/AppButton";
import InputField from "@/components/ui/InputField";
import { useRegister } from "@/hooks/query-client/useRegister";
import { useAuthStore } from "@/stores/useAuthStore";
import { useUserStore } from "@/stores/useUserStore";
import { handleApiError } from "@/utils/handleApiError";
import { getToken } from "@/utils/token";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { KeyboardAvoidingView, Platform, Text } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import Toast from "react-native-toast-message";
import { z } from "zod";

export const SignupSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
export type SignupFormData = z.infer<typeof SignupSchema>;

export default function Signup() {
  const router = useRouter();
  const { setToken } = useAuthStore();
  const { mutate, isPending } = useRegister();
  const { setUser } = useUserStore();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(SignupSchema),
    defaultValues: { email: "", password: "" },
  });

  const [remember, setRemember] = useState(false);

  const onSubmit = (data: SignupFormData) => {
    mutate(data, {
      onSuccess: (response) => {
        const token = response?.token;
        const profile = response?.user?.profile;
        setUser(profile);

        if (token?.accessToken) {
          setToken(token);
          router.replace("/home");
        }
        Toast.show({
          type: "success",
          text1: "Signup successful",
          text2: "Get in touch when it matters",
        });
      },
      onError: (error) => {
        handleApiError(error, "Signup failed. Try again.");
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
        className="mt-2 p-6 justify-center h-screen"
      >
        <AuthHeader title="Feeling bored?" subtitle="Signup and get intouch" />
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

        <AppButton
          title="Get started"
          loading={isPending}
          onPress={handleSubmit(onSubmit)}
        />

        <Text className="mt-6 text-center text-sm text-gray-700">
          Already signedup?{" "}
          <Text
            className="text-[#7964FF] font-semibold"
            onPress={() => router.push("/(auth)/onboarding/signin")}
          >
            Signin
          </Text>
        </Text>
      </Animated.View>
    </KeyboardAvoidingView>
  );
}
