import React from "react";
import { View } from "react-native";
import { StyleSheet } from "react-native";

const CameraActionBar = ({ Left, Middle, Right }) => {
  return (
    <View style={style.container}>
      <View style={style.div}>{Left}</View>
      <View style={style.div}>{Middle}</View>
      <View style={style.div}>{Right}</View>
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 60,
  },
  div: {
    width: 50,
  },
});

export default CameraActionBar;
