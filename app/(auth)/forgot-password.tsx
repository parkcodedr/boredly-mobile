"use client";

import AuthHeader from "@/components/auth/AuthHeader";
import AppButton from "@/components/ui/AppButton";
import InputField from "@/components/ui/InputField";
import { useForgotPassword } from "@/hooks/query-client/useForgotPassword";
import { handleApiError } from "@/utils/handleApiError";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { KeyboardAvoidingView, Platform, View } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";
import Toast from "react-native-toast-message";
import { z } from "zod";

const schema = z.object({
  email: z.string().email("Enter a valid email address."),
});

type FormData = z.infer<typeof schema>;

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const { control, handleSubmit } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { email: "" },
  });

  const { mutate, isPending } = useForgotPassword();

  const onSubmit = (data: FormData) => {
    mutate(data.email, {
      onSuccess: () => {
        Toast.show({
          type: "success",
          text1: "Code Sent",
          text2: "A verification code has been sent to your email.",
        });

        router.push({
          pathname: "/verify-code",
          params: { email: data.email },
        });
      },
      onError: (error: any) => {
        handleApiError(error, "Unable to sent code. Try again.");
      },
    });
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Animated.View entering={FadeInUp.duration(400)}>
        <AuthHeader
          title="Forgot Password?"
          subtitle="Enter your email address and we’ll send you a code to reset your password."
        />

        <View className="pt-16 px-6">
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, value }, fieldState: { error } }) => (
              <InputField
                value={value}
                onChangeText={onChange}
                placeholder="Email"
                label="Email"
                icon="email"
                keyboardType="email-address"
                autoCapitalize="none"
                error={error?.message}
              />
            )}
          />

          <AppButton
            title="Submit"
            loading={isPending}
            onPress={handleSubmit(onSubmit)}
          />
        </View>
      </Animated.View>
    </KeyboardAvoidingView>
  );
}
