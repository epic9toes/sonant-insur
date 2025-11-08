import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { AntDesign, Ionicons } from "@expo/vector-icons";
import RecentItem from "../components/recentItem";

const Dashboard = () => {
  return (
    <SafeAreaView className="flex-1 px-5">
      <Text className="font-semibold text-4xl py-5">Hello, There</Text>

      {/* Dashboard */}
      <View className="my-5 flex-row flex-wrap gap-4">
        {[
          {
            id: 1,
            title: "Pending Claims",
            count: 24,
            color: "text-gray-900",
            border: "border-gray-200",
          },
          {
            id: 2,
            title: "Urgent Today",
            count: 5,
            color: "text-blue-500",
            border: "border-blue-200 bg-blue-50",
          },
          {
            id: 3,
            title: "Completed",
            count: 15,
            color: "text-green-900",
            border: "border-gray-200 bg-green-50",
          },
          {
            id: 4,
            title: "Under Review",
            count: 8,
            color: "text-amber-500",
            border: "border-amber-200 bg-amber-50",
          },
        ].map((item) => (
          <View
            key={item.id}
            className={`border rounded-xl p-5 flex-1 min-w-[45%] ${item.border}`}
          >
            <Text className="text-lg text-gray-500">{item.title}</Text>
            <Text className={`text-4xl font-bold ${item.color}`}>
              {item.count}
            </Text>
          </View>
        ))}
      </View>

      {/* Quick Actions */}
      <View className="flex-row gap-4 h-[20%]">
        <TouchableOpacity
          activeOpacity={0.8}
          className="border border-gray-200 flex-1 justify-center items-center"
        >
          <View className="bg-blue-500 items-center rounded-full p-4">
            <AntDesign name="plus" size={24} color="white" />
          </View>
          <Text className="pt-2 font-semibold">New Claim</Text>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.8}
          className="border border-gray-200 flex-1 justify-center items-center"
        >
          <View className="bg-blue-500 items-center rounded-full p-4">
            <Ionicons name="chatbox-ellipses-outline" size={24} color="white" />
          </View>
          <Text className="pt-2 font-semibold">Chat Assistant</Text>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.8}
          className="border border-gray-200 flex-1 justify-center items-center"
        >
          <View className="bg-blue-500 items-center rounded-full p-4">
            <Ionicons name="search-outline" size={24} color="white" />
          </View>
          <Text className="pt-2 font-semibold">Search Claims</Text>
        </TouchableOpacity>
      </View>

      <View className="flex-1 mt-5">
        {/* Recent Activities */}
        <Text className="font-bold text-2xl mb-2">Recent Activities</Text>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1 }}
        >
          {[1, 2, 3, 4, 5, 6, 7].map((item, index) => (
            <RecentItem key={index} />
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default Dashboard;
