"use client";

import { Feather, SimpleLineIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import { Pressable, Text, TextInput, TextInputProps, View } from "react-native";

interface InputFieldProps extends TextInputProps {
  label: string;
  icon?: "email" | "lock" | "user" | "phone";
  error?: string;
  secureTextEntry?: boolean;
}

const iconMap = {
  email: <SimpleLineIcons name="envelope" size={20} color="#aaa" />,
  lock: <Feather name="lock" size={20} color="#aaa" />,
  user: <Feather name="user" size={20} color="#aaa" />,
  phone: <Feather name="phone" size={20} color="#aaa" />,
};

export default function InputField({
  label,
  icon,
  error,
  secureTextEntry = false,
  ...props
}: InputFieldProps) {
  const [showPassword, setShowPassword] = useState(!secureTextEntry);

  const isPassword = icon === "lock";

  return (
    <View className="mb-4">
      <Text className="text-gray-700 mb-2 font-semibold">{label}</Text>
      <View
        className={`flex-row items-center rounded-xl px-4 h-12 border  ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      >
        {icon && iconMap[icon]}

        <TextInput
          className="flex-1 ml-3 py-3 text-base text-black "
          secureTextEntry={!showPassword && secureTextEntry}
          {...props}
        />

        {isPassword && (
          <Pressable onPress={() => setShowPassword((prev) => !prev)}>
            <Feather
              name={showPassword ? "eye" : "eye-off"}
              size={20}
              color="#aaa"
            />
          </Pressable>
        )}
      </View>

      {error && <Text className="text-red-500 text-sm mt-1 ml-1">{error}</Text>}
    </View>
  );
}
