import React from "react";
import { View, StyleSheet } from "react-native";
import AppIconButton from "../common/AppIconButton";
import { height, width } from "../config/dimensions";
import CameraActionBar from "./CameraActionBar";

const size = 25;
const color = "white";
function CameraContents({ takeSnap, flash }) {
  return (
    <View style={styles.container}>
      <CameraActionBar
        Left={
          <AppIconButton
            name={flash ? "ios-flash-off" : "ios-flash"}
            type="ionicon"
            size={size}
            color={color}
          />
        }
      />
      <CameraActionBar
        Left={
          <AppIconButton
            onPress={() => console.log("x")}
            name="ios-images"
            type="ionicon"
            size={size}
            color={color}
          />
        }
        Middle={
          <AppIconButton
            onPress={() => takeSnap()}
            name="camera"
            type="entypo"
            size={size}
            color={color}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: height,
    width: width,
    justifyContent: "space-between",
  },
});

export default CameraContents;
