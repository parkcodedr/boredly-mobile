"use client";

import AuthHeader from "@/components/auth/AuthHeader";
import AppButton from "@/components/ui/AppButton";
import InputField from "@/components/ui/InputField";
import { useResetPassword } from "@/hooks/query-client/useResetPassword";
import { handleApiError } from "@/utils/handleApiError";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { KeyboardAvoidingView, Platform, View } from "react-native";
import Toast from "react-native-toast-message";
import { z } from "zod";

const schema = z
  .object({
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords must match",
    path: ["confirmPassword"],
  });

type FormData = z.infer<typeof schema>;

export default function ResetPasswordScreen() {
  const { token } = useLocalSearchParams();
  const router = useRouter();
  const { mutate: submitReset, isPending } = useResetPassword();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    if (!token || typeof token !== "string") {
      Toast.show({
        type: "error",
        text1: "Token missing",
        text2: "Please verify your code again.",
      });
      router.push("/forgot-password");
      return;
    }

    submitReset(
      { token, password: data.password },
      {
        onSuccess: () => {
          Toast.show({
            type: "success",
            text1: "Password Reset",
            text2: "Your password was updated successfully.",
          });
          router.replace("/login/password");
        },
        onError: (error) => {
          handleApiError(error, "Failed to reset password");
        },
      }
    );
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-[#F5F5F5]"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <AuthHeader
        title="Reset Your Password"
        subtitle="Please enter your new password"
      />
      <View className="px-6 pt-20">
        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, value } }) => (
            <InputField
              label="New Password"
              value={value}
              onChangeText={onChange}
              placeholder="Enter password"
              secureTextEntry
              icon="lock"
              error={errors.password?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="confirmPassword"
          render={({ field: { onChange, value } }) => (
            <InputField
              label="Confirm Password"
              value={value}
              onChangeText={onChange}
              placeholder="Confirm password"
              secureTextEntry
              icon="lock"
              error={errors.confirmPassword?.message}
            />
          )}
        />

        <AppButton
          title="Reset Password"
          loading={isPending}
          onPress={handleSubmit(onSubmit)}
        />
      </View>
    </KeyboardAvoidingView>
  );
}
