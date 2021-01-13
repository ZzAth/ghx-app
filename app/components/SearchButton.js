import React from "react";
import { View, Text } from "react-native";
import { Icon } from "react-native-elements";
import { TouchableOpacity } from "react-native-gesture-handler";

export default function SearchButton({ size = 40, name = "search" }) {
  return (
    <TouchableOpacity>
      <Icon name={name} size={size} />
    </TouchableOpacity>
  );
}
