import { View, Text } from "react-native";
import React from "react";
import { AntDesign } from "@expo/vector-icons";

const ClaimItem = () => {
  return (
    <View className="flex-row justify-between bg-white p-4 rounded-xl mb-3">
      <View className="flex-row items-center gap-4">
        {/* icon */}
        <View className="bg-blue-50 rounded-full p-3">
          <AntDesign name="car" size={24} color="blue" />
        </View>
        <View>
          <Text className="text-lg font-semibold">Eleanor Vance</Text>
          <Text className="text-gray-400 font-medium">Policy #23145</Text>
          <Text className="text-gray-300">Submitted 7th Jun 2025</Text>
        </View>
      </View>
      {/* status */}
      <Text className="text-yellow-500">Pending</Text>
    </View>
  );
};

export default ClaimItem;
