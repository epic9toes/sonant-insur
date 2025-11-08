import { View, TextInput, StyleSheet, Text, ScrollView } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import AiChat from "../components/aiChat";
import UserChat from "../components/userChat";
import { Ionicons, SimpleLineIcons } from "@expo/vector-icons";
import {
  KeyboardAwareScrollView,
  KeyboardToolbar,
  useKeyboardHandler,
} from "react-native-keyboard-controller";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";

const OFFSET = 42;
const useGradualAnimation = () => {
  const totalOffset = OFFSET;
  const height = useSharedValue(totalOffset);

  useKeyboardHandler(
    {
      onMove: (event) => {
        "worklet";
        height.value = Math.max(event.height + OFFSET, totalOffset);
      },
    },
    []
  );
  return { height };
};

const Chat = () => {
  return (
    <>
      <SafeAreaView className="flex-1 bg-stone-50">
        {/* title (Static Header) */}
        <Text className="text-center font-semibold text-lg py-2">
          Claims Assistant
        </Text>

        <KeyboardAwareScrollView
          bottomOffset={12}
          contentContainerStyle={styles.container}
        >
          {/* 3. Chat history/interface */}
          <View className="border-t border-b border-gray-200 flex-1 p-5">
            <ScrollView
              showsVerticalScrollIndicator={false}
              // Use flexGrow: 1 to ensure the content stretches to fill available space
              contentContainerStyle={{
                flexGrow: 1,
                justifyContent: "flex-end",
              }}
            >
              {/* The actual chat messages */}
              <AiChat />
              <UserChat />
              {/* The actual chat messages */}
              <AiChat />
              <UserChat />
              {/* The actual chat messages */}
              <AiChat />
              <UserChat />
              {/* The actual chat messages */}
              <AiChat />
              <UserChat />
            </ScrollView>
          </View>

          {/* 4. Suggestions  */}
          <View className="my-4">
            <ScrollView
              horizontal
              className="gap-4"
              showsHorizontalScrollIndicator={false}
            >
              {/* item */}
              <View className="border border-gray-300 bg-white rounded-full py-2 px-5 mr-3">
                <Text className="font-medium">List active claims</Text>
              </View>
              {/* item */}
              <View className="border border-gray-300 bg-white rounded-full py-2 px-5 mr-3">
                <Text className="font-medium">Email client</Text>
              </View>
              {/* item */}
              <View className="border border-gray-300 bg-white rounded-full py-2 px-5 mr-3">
                <Text className="font-medium">Claim statements</Text>
              </View>
            </ScrollView>
          </View>

          {/* 5. Chat Input  */}
          <View className="border border-gray-200 rounded-xl p-2 bg-white flex-row items-center">
            <Ionicons name="attach-outline" size={26} color="black" />
            <TextInput
              placeholderTextColor={"gray"}
              placeholder="Type message..."
              className="rounded-full min-w-[70%] flex-grow text-lg text-black"
            />
            <SimpleLineIcons name="microphone" size={24} color="black" />
          </View>
        </KeyboardAwareScrollView>
      </SafeAreaView>
    </>
  );
};

export default Chat;

const styles = StyleSheet.create({
  container: {
    gap: 16,
    padding: 16,
  },
  listStyle: {
    padding: 16,
    gap: 16,
  },
  textInput: {
    width: "auto",
    flexGrow: 1,
    flexShrink: 1,
    height: 45,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: "#d8d8d8",
    backgroundColor: "#fff",
    padding: 8,
    marginBottom: 8,
  },
});
