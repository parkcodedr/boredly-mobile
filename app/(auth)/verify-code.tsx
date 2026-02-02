"use client";

import AuthHeader from "@/components/auth/AuthHeader";
import AppButton from "@/components/ui/AppButton";
import { useVerifyOtp } from "@/hooks/query-client/useVerifyOtp";
import { handleApiError } from "@/utils/handleApiError";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  NativeSyntheticEvent,
  Platform,
  TextInput,
  TextInputKeyPressEventData,
  View,
} from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";
import Toast from "react-native-toast-message";

export default function VerifyCodeScreen() {
  const params = useLocalSearchParams();
  const email = params.email as string;
  const { mutate: verifyOtp, isPending } = useVerifyOtp();

  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const inputs = useRef<Array<TextInput | null>>([]);
  const router = useRouter();

  const handleChange = (text: string, index: number) => {
    if (!/^[0-9]?$/.test(text)) return;
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);
    if (text && index < inputs.current.length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (
    e: NativeSyntheticEvent<TextInputKeyPressEventData>,
    index: number
  ) => {
    if (e.nativeEvent.key === "Backspace") {
      const newCode = [...code];

      if (newCode[index] === "" && index > 0) {
        inputs.current[index - 1]?.focus();
      } else {
        newCode[index] = "";
        setCode(newCode);
      }
    }
  };

  const handleVerify = () => {
    if (!email) {
      router.push("/forgot-password");
    }
    const otp = code.join("");
    if (otp.length !== 6) {
      Alert.alert("Invalid Code", "Please enter the full 6-digit code.");
      return;
    }

    verifyOtp(
      { email, otp },
      {
        onSuccess: (response) => {
          Toast.show({
            type: "success",
            text1: "Code Verified",
            text2: "Code verified successfully, set new password",
          });
          console.log({ response });

          router.push({
            pathname: "/reset-password",
            params: { token: response?.resetToken },
          });
        },
        onError: (error: any) => {
          handleApiError(error, "Unable to sent code. Try again.");
        },
      }
    );
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white "
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <AuthHeader
        title="Verify Code"
        subtitle=" Enter the 6-digit code we sent to your email address."
      />
      <Animated.View entering={FadeInUp.duration(400)}>
        <View className="px-6 pt-16">
          <View className="flex-row justify-between mb-10">
            {code.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => {
                  inputs.current[index] = ref;
                }}
                keyboardType="number-pad"
                maxLength={1}
                value={digit}
                onChangeText={(text) => handleChange(text, index)}
                onKeyPress={(e) => handleKeyPress(e, index)}
                className="border  text-center text-2xl  w-11 h-11 border-[#CDCDCD] font-semibold rounded-lg"
              />
            ))}
          </View>

          <AppButton
            title="Verify Otp"
            loading={isPending}
            onPress={handleVerify}
          />
        </View>
      </Animated.View>
    </KeyboardAvoidingView>
  );
}
