import React from "react";
import { Platform, StyleSheet } from "react-native";
import AppButton from "./AppButton";
import { colors } from "../config/colors";

function AppAddButton({ onPress }) {
  return (
    <AppButton
      containerStyle={styles.container}
      onPress={onPress}
      icon={{
        name: "plus",
        type: "entypo",
        size: 35,
        iconStyle: styles.icon,
        color: "white",
      }}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    right: 15,
    bottom: 15,
    height: 55,
    width: 55,
    margin: 0,
    padding: 0,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 5,
    shadowOpacity: 0.4,

    backgroundColor: colors.primaryColor,
  },
  icon: {
    marginRight: 0,
  },
});

export default AppAddButton;
