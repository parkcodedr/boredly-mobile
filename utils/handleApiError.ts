import { AxiosError } from "axios";
import Toast from "react-native-toast-message";

type ErrorResponse = {
  message?: string;
  error?: string;
  statusCode?: number;
  response?: {
    message?: string;
  };
};

export function handleApiError(
  error: unknown,
  fallbackMessage = "Something went wrong",
  toast = true,
) {
  let message = fallbackMessage;

  if (error instanceof AxiosError) {
    const data = error.response?.data as ErrorResponse;

    message =
      data?.response?.message ||
      data?.message ||
      error.message ||
      fallbackMessage;

    console.log({ error,data,message });

    console.error("API Error:", JSON.stringify(data, null, 2));
  }
  if (toast) {
    Toast.show({
      type: "error",
      text1: "Error",
      text2: message,
    });
  } else return message;
}
