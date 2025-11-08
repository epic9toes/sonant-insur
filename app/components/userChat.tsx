import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";

const blurhash =
  "|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[";

interface UserChatProps {
  message?: string;
  image?: string;
}
const UserChat = ({
  image = "https://images.pexels.com/photos/3474629/pexels-photo-3474629.jpeg?_gl=1*1qsz8a4*_ga*NDAwNjI4NzM5LjE3MzYwMzEzODM.*_ga_8JE65Q40S6*czE3NjI1NjM3OTEkbzgkZzEkdDE3NjI1NjQwODgkajU1JGwwJGgw",
  message = "What's the status of claim #12345",
}: UserChatProps) => {
  return (
    <View className="flex-row gap-2 items-end mb-3 max-w-[90%]">
      <View className="bg-blue-600 p-3 min-w-[88%] rounded-l-3xl rounded-t-2xl">
        <Text className="text-lg text-white">{message}</Text>
      </View>
      {/* user avatar */}
      <View className="bg-white rounded-full p-2 w-10 h-10 items-center justify-center overflow-hidden">
        {image ? (
          <Image
            style={styles.image}
            source={image}
            placeholder={{ blurhash }}
            contentFit="cover"
            transition={1000}
          />
        ) : (
          <Feather name="user" size={22} color="black" />
        )}
      </View>
    </View>
  );
};

export default UserChat;
const styles = StyleSheet.create({
  image: {
    width: 30,
    height: 30,
    overflow: "hidden",
    borderRadius: 150,
  },
});
