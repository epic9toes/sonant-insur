import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";

const blurhash =
  "|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[";

interface AiChatProps {
  image?: string;
  message?: string;
}
const AiChat = ({
  image = "https://images.pexels.com/photos/1975342/pexels-photo-1975342.jpeg?_gl=1*15c3goi*_ga*NDAwNjI4NzM5LjE3MzYwMzEzODM.*_ga_8JE65Q40S6*czE3NjI1NjM3OTEkbzgkZzEkdDE3NjI1NjM4MDUkajQ2JGwwJGgw",
  message = " Hello, how can I help you manage your claims today?",
}: AiChatProps) => {
  return (
    <View className="flex-row max-w-[90%] gap-2 items-end mb-3">
      {/* ai avatar */}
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
      <View className="bg-white p-3 min-w-[90%] rounded-t-xl">
        <Text className="text-lg">{message}</Text>
      </View>
    </View>
  );
};

export default AiChat;

const styles = StyleSheet.create({
  image: {
    width: 30,
    height: 30,
    overflow: "hidden",
    borderRadius: 150,
  },
});
