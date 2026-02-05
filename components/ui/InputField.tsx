"use client";

import { Feather, SimpleLineIcons } from "@expo/vector-icons";
import React, { useRef, useState } from "react";
import {
  Pressable,
  Text,
  TextInput,
  TextInputProps,
  View,
  Platform,
} from "react-native";

interface InputFieldProps extends TextInputProps {
  label: string;
  icon?: "email" | "lock" | "user" | "phone";
  error?: string;
  secureTextEntry?: boolean;
}

const iconMap = {
  email: <SimpleLineIcons name="envelope" size={20} color="#9CA3AF" />,
  lock: <Feather name="lock" size={20} color="#9CA3AF" />,
  user: <Feather name="user" size={20} color="#9CA3AF" />,
  phone: <Feather name="phone" size={20} color="#9CA3AF" />,
};

export default function InputField({
  label,
  icon,
  error,
  secureTextEntry = false,
  ...props
}: InputFieldProps) {
  const inputRef = useRef<TextInput>(null);
  const [showPassword, setShowPassword] = useState(!secureTextEntry);

  const isPassword = icon === "lock";

  return (
    <View className="mb-4">
      <Text className="mb-2 font-semibold text-gray-700">{label}</Text>

      {/* Entire input is clickable */}
      <Pressable
        onPress={() => inputRef.current?.focus()}
        className={`flex-row items-center rounded-xl border px-4 h-14 ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      >
        {icon && iconMap[icon]}

        <TextInput
          ref={inputRef}
          className="flex-1 ml-3 text-base text-gray-900 h-full"
          secureTextEntry={!showPassword && secureTextEntry}
          placeholderTextColor="#9CA3AF"
          textAlignVertical="center"
          {...props}
        />

        {isPassword && (
          <Pressable
            onPress={() => setShowPassword((prev) => !prev)}
            hitSlop={10}
          >
            <Feather
              name={showPassword ? "eye" : "eye-off"}
              size={20}
              color="#9CA3AF"
            />
          </Pressable>
        )}
      </Pressable>

      {error && (
        <Text className="mt-1 ml-1 text-sm text-red-500">{error}</Text>
      )}
    </View>
  );
}
