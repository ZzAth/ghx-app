import React from "react";
import { StyleSheet } from "react-native";
import { View } from "react-native";
import { Text } from "react-native";
import { AnimatedCircularProgress } from "react-native-circular-progress";
import { colors } from "../config/colors";

function CircleProgress({
  size = 50,
  width = 3,
  filling = 50,
  containerStyle,
}) {
  return (
    <View style={[style.container, containerStyle]}>
      <AnimatedCircularProgress
        size={size}
        width={width}
        fill={filling}
        tintColor={colors.primaryColor}
        backgroundColor="white"
      >
        {(fill) => (
          <Text style={{ color: "white" }}>{Math.floor(String(fill))}</Text>
        )}
      </AnimatedCircularProgress>
    </View>
  );
}

export default CircleProgress;
const style = StyleSheet.create({
  container: {
    position: "absolute",
    left: 10,
    bottom: 10,
    zIndex: 10,
  },
});
