import React from "react";
import { StyleSheet, Text, View } from "react-native";
import AppText from "../common/AppText";
import Logo from "../common/Logo";
import { colors } from "../config/colors";

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <View>
        <Logo />
        <AppText style={styles.center}>Gemlog</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    textAlign: "center",
    fontSize: 35,
    color: colors.primaryColor,
    fontWeight: "700",
    margin: 10,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
