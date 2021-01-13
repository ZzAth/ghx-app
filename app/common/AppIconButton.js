import React from "react";
import { View, StyleSheet } from "react-native";
import { TouchableOpacity } from "react-native";
import { Icon } from "react-native-elements";
import { colors } from "../config/colors";
import AppText from "./AppText";

function AppIconButton({
  name = "home",
  size = 50,
  color = colors.primaryColor,
  onPress,
  type,
  containerStyle,
  text,
  textColor,
  textStyle,
}) {
  return (
    <View style={[styles.container, containerStyle]}>
      <TouchableOpacity onPress={onPress}>
        <Icon type={type} name={name} size={size} color={color} />
        {text && (
          <AppText style={[textStyle, { color: textColor }]}>{text}</AppText>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
  },
});

export default AppIconButton;
