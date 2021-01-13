import React from "react";
import { View, StyleSheet } from "react-native";
import AppIcon from "../common/AppIcon";
import { colors } from "../config/colors";

function HeatBadge({ size = 15 }) {
  return (
    <View style={[styles.container, { height: size + 5, width: size + 5 }]}>
      <AppIcon
        name="fire"
        type="material-community"
        size={size}
        color={colors.heated}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    zIndex: 10,
    margin: 5,
    height: 20,
    width: 20,
    backgroundColor: "#FFFFFF70",
    // borderWidth: 2,
    borderColor: colors.heated,
    borderRadius: 50,
    justifyContent: "center",
  },
});

export default HeatBadge;
