import { View, Text, TextInput, ScrollView } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { EvilIcons } from "@expo/vector-icons";
import PrimaryButton from "../components/primaryButton";
import ClaimItem from "../components/claimItem";

const Claims = () => {
  return (
    <SafeAreaView className="p-4 bg-stone-50 flex-1">
      <Text className="text-2xl font-bold">Claims</Text>

      {/* search component */}
      <View className="bg-gray-100 flex-row items-center p-2 rounded-xl my-4">
        {/* icon */}
        <EvilIcons name="search" size={26} color="black" />
        {/* input */}
        <TextInput
          placeholderTextColor={"gray"}
          className="font-medium text-lg"
          placeholder="Search by client or policy #"
        />
      </View>

      {/* filters */}
      <View className="flex-row flex-wrap justify-between mb-4">
        <PrimaryButton width="" title="All" disabled />
        <PrimaryButton width="" title="Active" />
        <PrimaryButton width="" title="Urgent" disabled />
        <PrimaryButton width="" title="Completed" disabled />
      </View>

      {/* itemList */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <ClaimItem />
        <ClaimItem />
        <ClaimItem />
        <ClaimItem />
        <ClaimItem />
        <ClaimItem />
        <ClaimItem />
        <ClaimItem />
        <ClaimItem />
      </ScrollView>
    </SafeAreaView>
  );
};

export default Claims;
