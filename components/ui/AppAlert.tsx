"use client";

import { Text, View } from "react-native";

type AlertVariant = "error" | "success" | "info";

interface AppAlertProps {
  message: string;
  title?: string;
  variant?: AlertVariant;
}

const VARIANT_STYLES: Record<
  AlertVariant,
  {
    container: string;
    title: string;
    message: string;
  }
> = {
  error: {
    container: "border-red-200 bg-red-50",
    title: "text-red-600",
    message: "text-red-500",
  },
  success: {
    container: "border-green-200 bg-green-50",
    title: "text-green-600",
    message: "text-green-500",
  },
  info: {
    container: "border-blue-200 bg-blue-50",
    title: "text-blue-600",
    message: "text-blue-500",
  },
};

export default function AppAlert({
  message,
  title,
  variant = "error",
}: AppAlertProps) {
  const styles = VARIANT_STYLES[variant];

  return (
    <View className={`mb-4 rounded-lg border px-4 py-3 ${styles.container}`}>
      {title && (
        <Text className={`text-sm font-medium ${styles.title}`}>{title}</Text>
      )}
      <Text className={`text-sm mt-1 ${styles.message}`}>{message}</Text>
    </View>
  );
}
