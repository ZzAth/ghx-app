import React from "react";
import { StyleSheet, View } from "react-native";
import { TouchableOpacity } from "react-native-gesture-handler";
import { Icon } from "react-native-elements";
import AppText from "./AppText";
import { colors } from "../config/colors";

function AppLabelButton({ title, disabled, icon, onPress }) {
  return (
    <View style={[styles.container, disabled && { opacity: 0.5 }]}>
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled}
        style={[styles.content]}
      >
        <Icon
          name={icon?.name || "diamond"}
          size={icon?.size || 35}
          type={icon?.type || "font-awesome"}
          color={colors.primaryColor}
        />
      </TouchableOpacity>
      <AppText style={styles.title}>{title}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  content: {
    padding: 15,
    borderRadius: 100,
    backgroundColor: colors.white,
    marginBottom: 5,
  },
  title: {
    color: colors.primaryDark,
    fontWeight: "600",
    fontSize: 16,
  },
});

export default AppLabelButton;
