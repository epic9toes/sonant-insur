import { Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import AntDesign from "@expo/vector-icons/AntDesign";
import PrimaryButton from "./components/primaryButton";
import { router } from "expo-router";

const Home = () => {
  return (
    <SafeAreaView className="flex-1 justify-center items-center">
      {/* logo */}
      <View className="bg-blue-600 p-4 rounded-full">
        <AntDesign name="security-scan" size={36} color="white" />
      </View>

      {/* caption */}
      <Text className="font-bold text-4xl pt-4 pb-2">Select Your Role</Text>
      <Text className="text-gray-400 pb-2">
        Please choose how you want to proceed.
      </Text>

      {/* button options */}
      <View className="my-10 w-full items-center">
        <PrimaryButton title="Employee" onPress={() => router.push("(tabs)")} />
        <PrimaryButton
          title="Client"
          fontColor="text-black"
          bgColor="bg-white"
          activeColor="bg-stone-300"
        />
      </View>

      {/* version */}
      <Text>Version 1.0.2</Text>
    </SafeAreaView>
  );
};

export default Home;
