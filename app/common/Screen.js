import React from "react";
import { StyleSheet, View } from "react-native";
import Constants from "expo-constants";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scrollview";
import { StatusBar } from "expo-status-bar";

function Screen({ children, style, header }) {
  return (
    <View style={[styles.container, style]}>
      <StatusBar style="dark" networkActivityIndicatorVisible />
      {header}
      <KeyboardAwareScrollView>{children}</KeyboardAwareScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "transparent",
    paddingTop: Constants.statusBarHeight,
    height: "100%",
  },
});

export default Screen;
