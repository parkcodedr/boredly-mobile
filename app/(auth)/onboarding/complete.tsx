"use client";

import AppButton from "@/components/ui/AppButton";
import InputField from "@/components/ui/InputField";
import SelectInput from "@/components/ui/SelectInput";
import { COMFORT_LEVEL_OPTIONS, MOOD_OPTIONS } from "@/constants/onboarding";
import { useCompleteOnboarding } from "@/hooks/query-client/useOnboarding";
import { handleApiError } from "@/utils/handleApiError";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import z from "zod";

export const CompleteOnboardingSchema = z.object({
  mood: z.enum(["bored", "lonely", "relaxed", "vibing"]),
  comfortLevel: z
    .number()
    .min(1)
    .max(5, "Comfort level must be between 1 and 5"),
  username: z
    .string()
    .min(3, "Username too short")
    .max(20, "Username too long"),
  bio: z.string().max(140).optional(),
});

export type CompleteOnboardingForm = z.infer<typeof CompleteOnboardingSchema>;

export default function CompleteOnboarding() {
  const router = useRouter();
  const { mutate, isPending } = useCompleteOnboarding();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CompleteOnboardingForm>({
    resolver: zodResolver(CompleteOnboardingSchema),
    defaultValues: {
      mood: "relaxed",
      comfortLevel: 3,
      username: "",
      bio: "",
    },
  });

  const onSubmit = (data: CompleteOnboardingForm) => {
    mutate(
      {
        mood: data.mood,
        username: data.username,
        bio: data.bio,
        comfortLevel: Number(data.comfortLevel),
      },
      {
        onSuccess: () => {
          router.replace("/home");

          Toast.show({
            type: "success",
            text1: "Profile ready ✨",
            text2: "Let’s find someone to talk to",
          });
        },
        onError: (e: unknown) =>
          handleApiError(e, "Could not complete onboarding"),
      },
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-white p-6">
      <Text className="text-xl font-semibold mb-2">Set up your profile</Text>

      <Controller
        control={control}
        name="username"
        render={({ field }) => (
          <InputField
            label="Username"
            placeholder="chill_vibes"
            value={field.value}
            onChangeText={field.onChange}
            error={errors.username?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="bio"
        render={({ field }) => (
          <InputField
            label="Bio (optional)"
            placeholder="Just here to chat and unwind"
            multiline
            value={field.value}
            onChangeText={field.onChange}
            error={errors.bio?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="mood"
        render={({ field }) => (
          <SelectInput
            label="Mood"
            options={MOOD_OPTIONS}
            value={field.value}
            onChange={field.onChange}
            error={errors.mood?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="comfortLevel"
        render={({ field }) => (
          <SelectInput
            label="Comfort level"
            options={COMFORT_LEVEL_OPTIONS}
            value={field.value.toString()}
            onChange={field.onChange}
            error={errors.comfortLevel?.message}
          />
        )}
      />

      <View className="flex justify-end gap-4">
        <AppButton
          variant="outline"
          title="Skip"
          loading={isPending}
          onPress={() => router.push("/(tabs)/home")}
        />
        <AppButton
          title="Continue"
          loading={isPending}
          onPress={handleSubmit(onSubmit)}
        />
      </View>
    </SafeAreaView>
  );
}
