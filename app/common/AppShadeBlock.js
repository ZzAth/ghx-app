import React from "react";
import { View, StyleSheet } from "react-native";
import { colors } from "../config/colors";
import AppText from "./AppText";

function AppShadeBlock({ children, style, showmode }) {
  return (
    <View
      style={[
        styles.container,
        style,
        showmode && {
          marginVertical: 0,
          borderTopLeftRadius: 0,
          borderTopRightRadius: 0,
        },
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 10,
    backgroundColor: colors.primaryShade,
    borderRadius: 10,
  },
});

export default AppShadeBlock;
