"use client";

import { formatDistanceToNowStrict, isPast } from "date-fns";
import { Text, View } from "react-native";

import { BoredRequest } from "@/types/request";
import { JoinApprovalRow } from "./JoinApprovalRow";


interface Props {
  request: BoredRequest;
}

export default function MyRequestItem({ request }: Props) {
  const expired = isPast(new Date(request.expiresAt));

  const expiresIn = expired
    ? "Expired"
    : formatDistanceToNowStrict(new Date(request.expiresAt), {
        addSuffix: true,
      });

  const pendingParticipants = request.participants.filter(
    (p) => p.status === "PENDING",
  );

  const acceptedCount = request.participants.filter(
    (p) => p.status === "ACCEPTED",
  ).length;

  return (
    <View className="border border-gray-200 rounded-xl p-4 bg-white">
      {/* Header */}
      <View className="flex-row justify-between items-center mb-2">
        <Text className="font-semibold text-gray-900 capitalize">
          My {request.intent} request
        </Text>

        <View
          className={`px-3 py-1 rounded-full ${
            expired ? "bg-gray-100" : "bg-green-50"
          }`}
        >
          <Text
            className={`text-xs font-medium ${
              expired ? "text-gray-500" : "text-green-600"
            }`}
          >
            {expired ? "Expired" : "Active"}
          </Text>
        </View>
      </View>

      {/* Message */}
      {request.message && (
        <Text className="text-sm text-gray-600 mb-3">{request.message}</Text>
      )}

      {/* Meta */}
      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-xs text-gray-500">Ends {expiresIn}</Text>

        <Text className="text-xs text-gray-500">
          {acceptedCount}/{request.maxJoiners} joined
        </Text>
      </View>

      {/* Pending approvals */}
      <View className="border-t border-gray-100 pt-4">
        {pendingParticipants.length > 0 ? (
          <>
            <Text className="text-sm font-semibold text-gray-700 mb-3">
              Join requests ({pendingParticipants.length})
            </Text>

            {pendingParticipants.map((participant) => (
              <JoinApprovalRow
                key={participant.id}
                requestId={request.id}
                participantId={participant.userId}
              />
            ))}
          </>
        ) : (
          <Text className="text-xs text-gray-500">
            No pending join requests yet
          </Text>
        )}
      </View>
    </View>
  );
}
