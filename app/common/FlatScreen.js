import React from "react";
import { StyleSheet, View } from "react-native";
import Constants from "expo-constants";
import { height } from "../config/dimensions";
import { StatusBar } from "expo-status-bar";

function FlatScreen({ children, style, header }) {
  return (
    <React.Fragment>
      <StatusBar style="dark" />
      <View style={[styles.container, style]}>
        {header && <View>{header}</View>}
        {children}
      </View>
    </React.Fragment>
  );
}

const styles = StyleSheet.create({
  container: {
    height: height - 200,
    paddingTop: Constants.statusBarHeight,
    paddingBottom: Constants.statusBarHeight,
  },
});

export default FlatScreen;
