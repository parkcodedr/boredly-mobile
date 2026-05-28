import { useJoinBoredRequest } from "@/hooks/query-client/useRequests";
import { formatExpires } from "@/lib/utils";
import { BoredRequest } from "@/types/request";
import { Pressable, Text, View } from "react-native";
import Toast from "react-native-toast-message";

interface Props {
  request: BoredRequest;
}

export default function RequestItem({ request }: Props) {
  const { mutate: join, isPending, isSuccess } = useJoinBoredRequest();

  return (
    <View className="mb-4 rounded-xl border border-gray-200 bg-white p-4">
      <View className="flex-row items-center justify-between mb-2">
        <Text className="font-semibold text-gray-900">{request.userId}</Text>
        <View className="rounded-full bg-gray-100 px-3 py-1">
          <Text className="text-xs capitalize text-gray-600">
            {request.intent}
          </Text>
        </View>
      </View>

      {request.message ? (
        <Text className="mb-3 text-sm text-gray-600">{request.message}</Text>
      ) : null}

      <View className="flex-row items-center justify-between">
        <Text className="text-xs text-gray-500">
          Ends in {formatExpires(request.expiresAt)}
        </Text>

        <Pressable
          hitSlop={10}
          className="rounded-lg px-3 py-1"
          onPress={() =>
            join(request.id, {
              onSuccess: () => {
                Toast.show({
                  type: "success",
                  text1: "Request sent!",
                  text2: "Waiting for the owner to approve",
                });
              },
              onError: (error: any) => {
                Toast.show({
                  type: "error",
                  text1: "Failed to send request",
                  text2:
                    error?.response?.data?.message ?? "Something went wrong",
                });
              },
            })
          }
          disabled={isPending || isSuccess}
        >
          <Text className="font-semibold text-indigo-600">
            {isPending ? "Requesting..." : isSuccess ? "Requested ✓" : "Join"}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
