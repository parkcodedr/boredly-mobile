import { cn } from "@/lib/utils";
import React from "react";
import {
  ActivityIndicator,
  Pressable,
  PressableProps,
  Text,
  View,
} from "react-native";

interface AppButtonProps extends PressableProps {
  title: string;
  loading?: boolean;
  disabled?: boolean;
  variant?: "solid" | "outline";
  icon?: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function AppButton({
  title,
  loading = false,
  disabled = false,
  onPress,
  variant = "solid",
  size = "md",
  icon,
  className = "",
  ...rest
}: AppButtonProps) {
  const baseStyles =
    "h-14 px-4 flex-row justify-center items-center rounded-xl disabled:opacity-60";

  const solidStyles = "bg-[#4F6EF7]";
  const outlineStyles = "border border-[#4F6EF7] bg-transparent";

  const textColor = variant === "outline" ? "text-[#4F6EF7]" : "text-white";
  const sizeStyles =
    size === "sm" ? "h-10 px-3" : size === "lg" ? "h-16 px-5" : "h-14 px-4";

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      className={cn(
        baseStyles,
        variant === "solid" ? solidStyles : outlineStyles,
        sizeStyles,
        className,
      )}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === "outline" ? "#4F6EF7" : "white"}
        />
      ) : (
        <View className="flex-row items-center space-x-2">
          {icon && <View>{icon}</View>}
          <Text className={cn("font-semibold text-base", textColor)}>
            {title}
          </Text>
        </View>
      )}
    </Pressable>
  );
}
