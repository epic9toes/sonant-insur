import { View, Text } from "react-native";
import React from "react";
import { Feather } from "@expo/vector-icons";

const RecentItem = () => {
  return (
    <View className="flex-row items-center gap-4 bg-white p-5 rounded-xl border border-gray-200 mb-2">
      <View className="bg-amber-50 p-4 rounded-full">
        <Feather name="check-circle" size={24} color="black" />
      </View>
      <View>
        <Text className="text-base font-medium">
          Claim #C-2025-876 approved
        </Text>
        <Text className="text-gray-300">2 hours ago</Text>
      </View>
    </View>
  );
};

export default RecentItem;
