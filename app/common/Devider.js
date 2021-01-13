import React from "react";
import { View, StyleSheet } from "react-native";
import AppText from "./AppText";

function Devider({ text, style, textStyle }) {
  return (
    <View style={[styles.container, style]}>
      {text && <AppText text={text} style={[styles.text, textStyle]} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 20,
    backgroundColor: "#77777710",
  },
  text: {
    paddingLeft: 15,
    paddingVertical: 10,
    fontWeight: "600",
    color: "gray",
    fontSize: 16,
  },
});

export default Devider;
