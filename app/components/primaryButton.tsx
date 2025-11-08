import { Text, TouchableOpacity } from "react-native";
import React from "react";

interface PrimaryButtonProps {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
  bgColor?: string;
  activeColor?: string;
  fontColor?: string;
  width?: string;
}
const PrimaryButton = ({
  title,
  onPress,
  disabled = false,
  bgColor = "bg-blue-600",
  activeColor = "bg-blue-700",
  fontColor = "text-white",
  width = "w-3/4",
}: PrimaryButtonProps) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      className={`${bgColor} my-2 ${width} rounded-xl px-6 py-4 items-center justify-center shadow-lg active:${activeColor} disabled:bg-gray-400`}
      onPress={onPress}
      disabled={disabled}
    >
      <Text className={`font-semibold text-lg ${fontColor}`}>{title}</Text>
    </TouchableOpacity>
  );
};

export default PrimaryButton;
