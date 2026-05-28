"use client";

import AppButton from "@/components/ui/AppButton";
import {
  useAcceptJoinRequest,
  useRejectJoinRequest,
} from "@/hooks/query-client/useRequests";
import { router } from "expo-router";
import { Text, View } from "react-native";

interface Props {
  requestId: string;
  participantId: string;
}

export function JoinApprovalRow({ requestId, participantId }: Props) {
  const { mutate: accept, isPending: accepting } = useAcceptJoinRequest();
  const { mutate: reject, isPending: rejecting } = useRejectJoinRequest();

  return (
    <View className="flex justify-between mb-3">
      <Text className="text-sm text-gray-700">Someone wants to join</Text>

      <View className="flex-row gap-2 mt-4">
        <AppButton
          className="px-10"
          title="Accept"
          size="sm"
          loading={accepting}
          onPress={() =>
            accept(
              { requestId, participantUserId: participantId },
              {
                onSuccess: (data) => {
                  router.push(`/chat/${data.sessionId}`);
                },
              },
            )
          }
        />

        <AppButton
          className="px-10"
          title="Decline"
          size="sm"
          variant="outline"
          loading={rejecting}
          onPress={() =>
            reject({ requestId, participantUserId: participantId })
          }
        />
      </View>
    </View>
  );
}
