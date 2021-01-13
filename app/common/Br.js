import React from "react";
import { View, StyleSheet } from "react-native";

function Br({ height = 10 }) {
  return <View style={[styles.container, { height }]}></View>;
}

const styles = StyleSheet.create({
  container: {
    height: 10,
  },
});

export default Br;
