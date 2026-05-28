"use client";

import { FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import CreateRequestCard from "@/components/requests/CreateRequestCard";
import EmptyRequestsState from "@/components/requests/EmptyRequestsState";
import MyRequestItem from "@/components/requests/MyRequestItem";
import RequestItem from "@/components/requests/RequestItem";
import RequestSkeleton from "@/components/requests/RequestSkeleton";

import {
  useBrowseRequests,
  useMyRequest,
} from "@/hooks/query-client/useRequests";

import { useState } from "react";
import { RefreshControl } from "react-native";

export default function RequestsScreen() {
  const {
    data: myRequest,
    isLoading: myLoading,
    refetch: refetchMine,
  } = useMyRequest();
  const {
    data: requests = [],
    isLoading: browseLoading,
    refetch: refetchBrowse,
  } = useBrowseRequests();

  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([refetchMine(), refetchBrowse()]);
    setRefreshing(false);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 px-6 pt-4">
        {/* Header */}
        <View className="mb-6">
          <Text className="text-xl font-semibold text-gray-900">Requests</Text>
          <Text className="text-sm text-gray-500 mt-1">
            Find someone who wants to talk right now
          </Text>
        </View>

        
        <View className="mb-8">
          <Text className="text-sm font-semibold text-gray-700 mb-2">
            My active request
          </Text>
          {myLoading ? (
            <RequestSkeleton />
          ) : myRequest ? (
            <MyRequestItem request={myRequest} />
          ) : (
            <CreateRequestCard />
          )}
        </View>

        <View className="flex-1">
          <Text className="text-sm font-semibold text-gray-700 mb-3">
            Available requests
          </Text>

          {browseLoading ? (
            <>
              <RequestSkeleton />
              <RequestSkeleton />
            </>
          ) : requests && requests.length > 0 ? (
            <FlatList
              data={requests}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => <RequestItem request={item} />}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 40 }}
              refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              }
            />
          ) : (
            <FlatList
              data={[]}
              renderItem={null}
              refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              }
              ListEmptyComponent={<EmptyRequestsState />}
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}
