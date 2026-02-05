"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

import AppButton from "@/components/ui/AppButton";
import InputField from "@/components/ui/InputField";
import SelectInput from "@/components/ui/SelectInput";

import AppAlert from "@/components/ui/AppAlert";
import {
  EXPIRY_OPTIONS,
  INTENT_OPTIONS,
  JOINER_OPTIONS,
} from "@/constants/requests";
import { useCreateBoredRequest } from "@/hooks/query-client/useRequests";
import { handleApiError } from "@/utils/handleApiError";
import { useState } from "react";
import z from "zod";

export const CreateBoredRequestSchema = z.object({
  intent: z.enum(["chat", "listen", "vent", "vibe"]),
  message: z.string().max(140).optional(),
  maxJoiners: z.number().min(1).max(5),
  expiresInMinutes: z.number().min(15).max(180),
});

export type CreateBoredRequestForm = z.infer<typeof CreateBoredRequestSchema>;

export default function CreateRequestScreen() {
  const router = useRouter();
  const { mutate, isPending } = useCreateBoredRequest();
  const [errorMessage, setErrorMessage] = useState<string | undefined | null>(
    "",
  );

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateBoredRequestForm>({
    resolver: zodResolver(CreateBoredRequestSchema),
    defaultValues: {
      intent: "chat",
      message: "",
      maxJoiners: 1,
      expiresInMinutes: 60,
    },
  });

  const onSubmit = (data: CreateBoredRequestForm) => {
    mutate(data, {
      onSuccess: () => {
        Toast.show({
          type: "success",
          text1: "Request created",
          text2: "Waiting for someone to join",
        });

        router.replace("/(tabs)/requests");
      },
      onError: (e: unknown) => {
        const error = handleApiError(e, "Could not create request", false);
        setErrorMessage(error);
      },
    });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      className="flex-1 bg-white"
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <SafeAreaView className="flex-1 bg-white">
          <View className="px-6 pt-4">
            <Text className="text-xl font-semibold text-gray-900 mb-1">
              Create request
            </Text>
            <Text className="text-sm text-gray-500 mb-6">
              Let others know how you want to connect
            </Text>

            {errorMessage && (
              <AppAlert
                title="Something went wrong"
                message={errorMessage}
                variant="error"
              />
            )}

            {/* Intent */}
            <Controller
              control={control}
              name="intent"
              render={({ field }) => (
                <SelectInput
                  label="Intent"
                  options={INTENT_OPTIONS}
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.intent?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="message"
              render={({ field }) => (
                <InputField
                  label="Message (optional)"
                  placeholder="Anyone up for a chill convo?"
                  multiline
                  value={field.value}
                  onChangeText={field.onChange}
                  error={errors.message?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="maxJoiners"
              render={({ field }) => (
                <SelectInput
                  label="Max joiners"
                  options={JOINER_OPTIONS}
                  value={field.value.toString()}
                  onChange={(val) => field.onChange(Number(val))}
                  error={errors.maxJoiners?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="expiresInMinutes"
              render={({ field }) => (
                <SelectInput
                  label="Expires in"
                  options={EXPIRY_OPTIONS}
                  value={field.value.toString()}
                  onChange={(val) => field.onChange(Number(val))}
                  error={errors.expiresInMinutes?.message}
                />
              )}
            />

            <AppButton
              title="Create request"
              loading={isPending}
              onPress={handleSubmit(onSubmit)}
            />

            <Text className="text-xs text-gray-500 text-center mt-4">
              Requests auto-expire and can be ended anytime.
            </Text>
          </View>
        </SafeAreaView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
